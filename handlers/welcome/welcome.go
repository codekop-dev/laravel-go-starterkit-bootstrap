package welcome

import (
	"go.laravel.com/web"
)

func Show(*web.Request) *web.Response {
	return web.Redirect("/dashboard")
}
