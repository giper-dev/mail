/** @jsx $mol_jsx */
namespace $ {
	$hyoo_crus_yard.masters = [
		"http://localhost:9090/"
		// "http://127.0.0.1:9090/"
		// $mol_dom_context.document.location.origin +'/',
	]

	// используем hyoo_crus_app_node чтобы сразу иметь крас ноду
	export class $gd_mail extends $hyoo_crus_app_node {

		@$mol_action
		send_mail( payload: {
			from: string,
			to: string,
			subject: string,
			text: string,
		} ) {

			// init email sender
			const mail_sender = $node[ "nodemailer" ].createTransport({
				sendmail: true, // enable Sendmail as transport
			});

			mail_sender.sendMail(payload)
		}



		@$mol_mem
		sender_loop() {
			this.$.$mol_log3_done({
				place: this,
				message: 'Started Sender loop',
			})

			const home_land = this.$.$hyoo_crus_glob.home().land()
			home_land.give( null, $hyoo_crus_rank_rule )
			const need_send_email_list = home_land.Node( $gd_mail_app_home ).Item('').NeedSendMails(null)!

			for (const email of need_send_email_list.remote_list() ?? []) {
				try {
					if(email.sended(null)!.val() == true)
						continue

					this.send_mail({
						from: email.from(null)!.val() ?? "error@mail.giper.dev",
						to: email.to(null)!.val() ?? "empty@mail.giper.dev",
						subject: email.subject(null)!.val() ?? "",
						text: email.text(null)!.val() ?? "",
					})

					email.sended(null)!.val(true)
				} catch( error ) {
					$mol_fail_log( error )
					continue;
				}
			}
		}

		@$mol_memo.method
		join() {
			return new $gd_mail_join
		}

		@$mol_memo.method
		mail_server() {
			this.receiver_loop()
			this.sender_loop()
		}

		@$mol_memo.method
		receiver_loop() {
			// $mol_wire_solid()

			this.$.$mol_log3_done({
				place: this,
				message: 'Started Receive loop',
			})

			// init db
			const home_land = this.$.$hyoo_crus_glob.home().land()
			home_land.give( null, $hyoo_crus_rank_rule )
			const list = home_land.Node( $gd_mail_app_home ).Item( '' )

/*	example add message to crus
			const new_mail_in_crus = list.Mails(null)!.make(null)
			new_mail_in_crus.land().give(null, $hyoo_crus_rank_rule)
			new_mail_in_crus.subject(null)!.val("mail.subject")
			new_mail_in_crus.text(null)!.val("mail.text")

			new_mail_in_crus.from(null)!.val("mail.from!.text")
			new_mail_in_crus.to(null)!.val("JSON.stringify(mail.to)")
			
			new_mail_in_crus.date(null)!.val("JSON.stringify(mail.date)")
*/

			// init email reseiver
			const { simpleParser } = $node[ "mailparser" ]
			const { SMTPServer } = $node[ "smtp-server" ]

			const SERVER_PORT = 25
			const SERVER_HOST = false
	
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
							/*
								text
								subject
								date
								to.text
								from.text
							*/
							const new_mail_in_crus = list.InboxMails(null)!.make(null)
							new_mail_in_crus.land().give(null, $hyoo_crus_rank_rule)
							new_mail_in_crus.subject(null)!.val(mail.subject)
							new_mail_in_crus.text(null)!.val(mail.text)

							new_mail_in_crus.from(null)!.val(mail.from!.text)
							new_mail_in_crus.to(null)!.val(JSON.stringify(mail.to))
							
							new_mail_in_crus.date(null)!.val(JSON.stringify(mail.date))
							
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

			server.on('error', err => {
				console.log('Error occurred');
				console.log(err);
			});
			
			// start reseive email messages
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
