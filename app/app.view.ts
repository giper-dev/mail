namespace $.$$ {

	$hyoo_crus_yard.masters = [
		$mol_dom_context.document.location.origin +'/',
	]

	export class $gd_mail_app extends $.$gd_mail_app {
		// override key_public() {
		// 	return this.$.$hyoo_crus_auth.current().public().toString()
		// }

		// @$mol_mem
		// share_link() {
		// 	return this.$.$mol_state_arg.link({
		// 		panel: this.$.$hyoo_crus_glob.home($gd_mail_app_home).land_ref().description!,
		// 	})
		// }

		@ $mol_mem
		home() {
			// const ref = $hyoo_crus_ref( this.$.$mol_fetch.text( $hyoo_crus_yard.masters[0] + 'join' ) )
			const ref = $hyoo_crus_ref( this.$.$mol_fetch.text( '/join' ) )
			return this.$.$hyoo_crus_glob.Node( ref,  $gd_mail_app_home )
		}

		@ $mol_mem
		remote_list_mail() {
			return this.home().Mails(null)!.remote_list()//.map(e => e.val())//.map( key => this.Target( key ) ) ?? []
		}

		mails() {
			return this.remote_list_mail().map(e => this.Mail(e))
			// console.log(
				// this.home().Mails(null)?.remote_list()
			// )
			

			// const home_land = this.$.$hyoo_crus_glob.home().land()
			// home_land.give( null, $hyoo_crus_rank_rule )
			// const list = home_land.Node( $gd_mail_app_home ).Item( '' )
			
			// console.log(
			// 	list.Mails(null)!.items()
			// )
			
			// console.log(
			// 	list.ref().description!
			// )

			// return ["asd", "adswd"]
		}


		//@ts-ignore
		mail_subject(key:$gd_mail_app_home_mail) {
			return key.subject(null)!.val()
		}
		//@ts-ignore
		mail_text(key:$gd_mail_app_home_mail) {
			return key.text(null)!.val()
		}
		//@ts-ignore
		mail_to(key:$gd_mail_app_home_mail) {
			return key.to(null)!.val()
		}
		//@ts-ignore
		mail_from(key:$gd_mail_app_home_mail) {
			return key.from(null)!.val()
		}
		//@ts-ignore
		mail_date(key:$gd_mail_app_home_mail) {
			return key.date(null)!.val()
		}
	}
}
