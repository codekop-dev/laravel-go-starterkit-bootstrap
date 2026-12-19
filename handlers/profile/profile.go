package profile

import (
	"log/slog"

	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/storage"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type UpdateProfile struct {
	Name   string      `json:"name"`
	Email  string      `json:"email" transform:"lowercase"`
	Avatar *web.Upload `json:"avatar"`
}

func (f *UpdateProfile) Rules(r *web.Request) (validation.Rules, error) {
	user := models.CurrentUser(r)

	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(255)),
		rule.Field(&f.Email, rule.Required, rule.Email, model.Unique[models.User]().Ignore(user)),
		rule.Field(&f.Avatar, rule.Image, rule.Max(2048)),
	), nil
}

func Edit(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	avatar := ""
	if user.AvatarPath != nil {
		var err error
		avatar, err = storage.Use("public").URL(r, *user.AvatarPath)
		if err != nil {
			return web.Fail(err)
		}
	}

	return inertia.Render("Profile/Edit", inertia.Props{
		"user": inertia.Props{
			"name":   user.Name,
			"email":  user.Email,
			"avatar": avatar,
		},
	})
}

func Update(r *web.Request) *web.Response {
	var form UpdateProfile
	if err := r.ValidateInto(&form); err != nil {
		return web.Fail(err)
	}

	user := models.CurrentUser(r)
	var oldAvatarPath string
	if user.AvatarPath != nil {
		oldAvatarPath = *user.AvatarPath
	}
	values := db.Values{
		"name":  form.Name,
		"email": form.Email,
	}
	var newAvatarPath string
	if form.Avatar != nil {
		path, err := form.Avatar.Store(r, storage.Use("public"), "avatars")
		if err != nil {
			return web.Fail(err)
		}
		newAvatarPath = path
		values["avatar_path"] = path
	}
	if err := model.Update(r, user, values); err != nil {
		if newAvatarPath != "" {
			if cleanupErr := storage.Use("public").Delete(r, newAvatarPath); cleanupErr != nil {
				slog.WarnContext(r.Context(), "could not remove uploaded avatar after profile update failed", "path", newAvatarPath, "error", cleanupErr)
			}
		}
		return web.Fail(err)
	}
	if newAvatarPath != "" && oldAvatarPath != "" {
		if err := storage.Use("public").Delete(r, oldAvatarPath); err != nil {
			slog.WarnContext(r.Context(), "could not remove previous profile avatar", "path", oldAvatarPath, "error", err)
		}
	}

	inertia.Flash(r, "status", "Profile updated.")

	return web.RedirectRoute("profile.edit")
}
