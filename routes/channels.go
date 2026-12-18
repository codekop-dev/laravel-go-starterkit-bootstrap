package routes

import (
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/models"
)

func Channels(channel *routing.Channels) {
	channel.PrivateRequest("example-channel", authorizeExampleChannel)
}

func authorizeExampleChannel(r *web.Request) (bool, error) {
	return models.CurrentUser(r) != nil, nil
}
