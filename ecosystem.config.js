module.exports = {
	apps: [
		{
			name: "mail",
			script: "node.js",
			cwd: "./-/",
			args: "port=9090",
			autorestart: true,
			env: {
				"TELEGRAM_TOKEN": ""
			},
		},
	],
};
