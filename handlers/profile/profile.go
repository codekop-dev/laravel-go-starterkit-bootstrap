package profile

import (
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type UpdateProfile struct {
	Name  string `json:"name"`
	Email string `json:"email" transform:"lowercase"`
}

func (f *UpdateProfile) Rules(r *web.Request) (validation.Rules, error) {
	user := models.CurrentUser(r)

	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(255)),
		rule.Field(&f.Email, rule.Required, rule.Email, model.Unique[models.User]().Ignore(user)),
	), nil
}

func Edit(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	return inertia.Render("Profile/Edit", inertia.Props{
		"user": inertia.Props{
			"name":  user.Name,
			"email": user.Email,
		},
	})
}

func Update(r *web.Request) *web.Response {
	var form UpdateProfile
	if err := r.ValidateInto(&form); err != nil {
		return web.Fail(err)
	}

	user := models.CurrentUser(r)
	if err := model.Update(r, user, db.Values{
		"name":  form.Name,
		"email": form.Email,
	}); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "status", "Profile updated.")

	return web.RedirectRoute("profile.edit")
}
