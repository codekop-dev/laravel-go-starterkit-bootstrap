package dashboard

import (
	"go.laravel.com/inertia"
	"go.laravel.com/storage"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	user := models.CurrentUser(r)
	avatar := ""
	if user.AvatarPath != nil {
		var err error
		avatar, err = storage.Use("public").URL(r, *user.AvatarPath)
		if err != nil {
			return web.Fail(err)
		}
	}

	return inertia.Render("Dashboard", inertia.Props{
		"user": inertia.Props{
			"name":   user.Name,
			"email":  user.Email,
			"avatar": avatar,
		},
	})
}
