/** @jsx $mol_jsx */
namespace $ {
	$hyoo_crus_yard.masters = [
		"http://localhost:9090/"
		// "http://127.0.0.1:9090/"
		// $mol_dom_context.document.location.origin +'/',
	]

	// используем hyoo_crus_app_node чтобы сразу иметь крас ноду
	export class $gd_mail extends $hyoo_crus_app_node {
		// Функция для отправки данных в Telegram

		// @$mol_action
		// gd_mail_alert_to_telegram( message: string ) {
		// 	const $gd_mail_telegram_token = process.env.TELEGRAM_TOKEN || ""
		// 	console.log({$gd_mail_telegram_token})
		// 	if($gd_mail_telegram_token == "")
		// 		return;
		// 	const chatId = '466661457' // ID получателя (пользователя)
		// 	const apiUrl = `https://api.telegram.org/bot${ $gd_mail_telegram_token }/sendMessage` // URL для отправки сообщения


		// 	// Параметры, которые будем отправлять
		// 	const params = {
		// 		chat_id: chatId, // ID чата
		// 		text: message, // Текст сообщения
		// 		parse_mode: 'HTML' // Режим парсинга HTML
		// 	}

		// 	// Отправляем данные с помощью fetch API
		// 	return $mol_fetch.json( apiUrl, {
		// 		method: 'POST',
		// 		headers: {
		// 			'Content-Type': 'application/json',
		// 		},
		// 		body: JSON.stringify( params )
		// 	} )
		// }


		// @ $mol_mem
		// _stat_update() {
		// 	this.$.$mol_log3_done({
		// 		place: this,
		// 		message: "_stat_update",
		// 		...{action:"tick", url: "_stat_update", title: "_stat_update" }
		// 	});
		// 	this.gd_mail_alert_to_telegram("restart node")

		// 	this.alerting()

		// 	this.ping_sites_loop()

		// }

		// @ $mol_mem
		// alerting() {
		// 	const home_land = this.$.$hyoo_crus_glob.home().land()
		// 	const list = home_land.Node( $gd_mail_app_server ).Item('').Users(null)!

		// 	for (const ref of list.items()) {
		// 		try {
		// 			const user = this.$.$hyoo_crus_glob.Node((ref as $hyoo_crus_ref), $gd_mail_app_home )
		// 			for (const site of user.Sites(null)?.remote_list() ?? []) { 

		// 				// ALERT о падении
		// 				if(site.last_ping_status(null)!.val() == false && (site.sended_alert(null)!.val() == false || site.sended_alert(null)!.val() == null)) {
		// 					this.gd_mail_alert_to_telegram(JSON.stringify({action:"site_down", url: site.url(null)!.val() }))

		// 					this.$.$mol_log3_fail({
		// 						place: this,
		// 						message: "ALERT",
		// 						...{action:"down_site", url: site.url(null)!.val() }
		// 					});

		// 					site.sended_alert(null)!.val(true)
		// 				}

		// 				// ALERT о поднятии
		// 				if(site.last_ping_status(null)!.val() == true && site.sended_alert(null)!.val() == true) {
		// 					this.gd_mail_alert_to_telegram(JSON.stringify({action:"site_up", url: site.url(null)!.val() }))

		// 					this.$.$mol_log3_fail({
		// 						place: this,
		// 						message: "ALERT",
		// 						...{action:"down_up", url: site.url(null)!.val() }
		// 					});

		// 					site.sended_alert(null)!.val(false)
		// 				}

		// 			}
		// 		} catch( error ) {
		// 			$mol_fail_log( error )
		// 			continue;
		// 		}
		// 	}
		// }

		// @ $mol_mem
		// ping_sites_loop() {
		// 	const home_land = this.$.$hyoo_crus_glob.home().land()
		// 	const list = home_land.Node( $gd_mail_app_server ).Item('').Users(null)!

		// 	for (const ref of list.items()) {
		// 		try {
		// 			const user = this.$.$hyoo_crus_glob.Node((ref as $hyoo_crus_ref), $gd_mail_app_home )
		// 			for (const site of user.Sites(null)?.remote_list() ?? []) { 
		// 				site.tick()
		// 			}
		// 		} catch( error ) {
		// 			$mol_fail_log( error )
		// 			continue;
		// 		}
		// 	}
		// }

		@$mol_memo.method
		join() {
			return new $gd_mail_join
		}

		@$mol_memo.method
		mail_server() {
			const home_land = this.$.$hyoo_crus_glob.home().land()
			home_land.give( null, $hyoo_crus_rank_rule )
			const list = home_land.Node( $gd_mail_app_home ).Item( '' )

			// const new_mail_in_crus = list.Mails(null)!.make(null)
			// new_mail_in_crus.land().give(null, $hyoo_crus_rank_rule)
			// new_mail_in_crus.subject(null)!.val("mail.subject")
			// new_mail_in_crus.text(null)!.val("mail.text")

			// new_mail_in_crus.from(null)!.val("mail.from!.text")
			// new_mail_in_crus.to(null)!.val("JSON.stringify(mail.to)")
			
			// new_mail_in_crus.date(null)!.val("JSON.stringify(mail.date)")
			
		/*
			text
			subject
			date
			to.text
			from.text
		*/
			
			// console.log(
			// 	list.ref().description!
			// )
			
			// msg.reply( list.ref().description! )

			// this.glob().home().hall_by( $my_person, $hyoo_crus_rank_public )
// AAAAAAAAAAAAAAAA
			
			$mol_wire_solid()

			const { simpleParser } = $node[ "mailparser" ]
			const { SMTPServer } = $node[ "smtp-server" ]

			const SERVER_PORT = 25
			const SERVER_HOST = false
			// Setup server
			const server = new SMTPServer( {
				// log to console
				logger: true,
				secure: false,
				// not required but nice-to-have
				banner: 'Welcome to My Awesome SMTP Server',
				// disable STARTTLS to allow authentication in clear text mode
				disabledCommands: [ 'AUTH', 'STARTTLS' ],
				// By default only PLAIN and LOGIN are enabled
				authMethods: [ 'PLAIN', 'LOGIN', 'CRAM-MD5' ],
				// Accept messages up to 10 MB
				size: 10 * 1024 * 1024,
				// allow overriding connection properties. Only makes sense behind proxy
				useXClient: true,
				hidePIPELINING: true,
				// use logging of proxied client data. Only makes sense behind proxy
				useXForward: true,
				// Setup authentication
				// Allow only users with username 'testuser' and password 'testpass'
				onAuth( auth, session, callback ) {
					let username = 'testuser'
					let password = 'testpass'
					// check username and password
					// if(
					// 	auth.username === username &&
					// 	( auth.method === 'CRAM-MD5'
					// 		? auth.validatePassword( password ) // if cram-md5, validate challenge response
					// 		: auth.password === password ) // for other methods match plaintext passwords
					// ) {
					// 	return callback( null, {
					// 		user: 'userdata' // value could be an user id, or an user object etc. This value can be accessed from session.user afterwards
					// 	} )
					// }
					return callback( new Error( 'Authentication failed' ) )
				},

				// Validate MAIL FROM envelope address. Example allows all addresses that do not start with 'deny'
				// If this method is not set, all addresses are allowed
				onMailFrom( address, session, callback ) {
					if( /^deny/i.test( address.address ) ) {
						return callback( new Error( 'Not accepted' ) )
					}
					callback()
				},
				// Validate RCPT TO envelope address. Example allows all addresses that do not start with 'deny'
				// If this method is not set, all addresses are allowed
				onRcptTo( address, session, callback ) {
					let err
					if( /^deny/i.test( address.address ) ) {
						return callback( new Error( 'Not accepted' ) )
					}
					// Reject messages larger than 100 bytes to an over-quota user
					// @ts-ignore
					if( address.address.toLowerCase() === 'almost-full@example.com' && Number( session.envelope.mailFrom.args.SIZE ) > 100 ) {
						err = new Error( 'Insufficient channel storage: ' + address.address ) as any
						err.responseCode = 452
						return callback( err )
					}
					callback()
				},
				// Handle message stream
				async onData( stream, session, callback ) {
					let data = ''
					stream.on( 'data', chunk => data += chunk )
					// stream.pipe(process.stdout);
					stream.on( 'end', () => {
						// console.log( { data } )

						simpleParser( data, {
							skipHtmlToText: true,
							skipImageLinks: true,
							skipTextToHtml: true,
							skipTextLinks: true,
							// keepDeliveryStatus: true,
							keepCidLinks: true
							//ignoreEmbedded: true
						}, ( err, mail ) => {
							if( err ) throw err
							// console.log(mail.subject);
							// console.log( { mail } )

							
							//
							/*
								text
								subject
								date
								to.text
								from.text
							*/
							const new_mail_in_crus = list.Mails(null)!.make(null)
							new_mail_in_crus.land().give(null, $hyoo_crus_rank_rule)
							new_mail_in_crus.subject(null)!.val(mail.subject)
							new_mail_in_crus.text(null)!.val(mail.text)

							new_mail_in_crus.from(null)!.val(mail.from!.text)
							new_mail_in_crus.to(null)!.val(JSON.stringify(mail.to))
							
							new_mail_in_crus.date(null)!.val(JSON.stringify(mail.date))
							//
							// TODO pass mail crus
							
							// let err;
							if( stream.sizeExceeded ) {
								err = new Error( 'Error: message exceeds fixed maximum message size 10 MB' )
								err.responseCode = 552
								return callback( err )
							}

							//@ts-ignore
							callback( null, 'Message queued as abcdef' ) // accept the message once the stream is ended				
						} )

						// let err;
						// if (stream.sizeExceeded) {
						//     err = new Error('Error: message exceeds fixed maximum message size 10 MB');
						//     err.responseCode = 552;
						//     return callback(err);
						// }
						// callback(null, 'Message queued as abcdef'); // accept the message once the stream is ended
					} )
				}
			} )

			// Setup server
			// console.log({simpleParser, SMTPServer})

			// console.log({simpleParser: $node["mailparser"].simpleParser, SMTPServer: $node["smtp-server"].SMTPServer})

			server.on('error', err => {
				console.log('Error occurred');
				console.log(err);
			});
			
			// start listening
			// @ts-ignore
			server.listen(SERVER_PORT, SERVER_HOST);
		}

		_auto() {
			this.mail_server()
		}
	}



	export class $gd_mail_join extends $mol_rest_resource {

		GET( msg: $mol_rest_message ) {

			const home_land = this.$.$hyoo_crus_glob.home().land()
			home_land.give( null, $hyoo_crus_rank_rule )

			const list = home_land.Node( $gd_mail_app_home ).Item( '' )

			msg.reply( list.ref().description! )
		}

	}
}

$.$gd_mail.serve()

/*
npm start
+ hd/canary port=9090
*/
