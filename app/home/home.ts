namespace $ {

	export class $gd_mail_app_home extends $hyoo_crus_dict.with({
		InboxMails: $hyoo_crus_list_ref_to( () => $gd_mail_app_home_mail ),
		NeedSendMails: $hyoo_crus_list_ref_to( () => $gd_mail_app_home_mail ),
	}) {}

	export class $gd_mail_app_home_mail extends $hyoo_crus_dict.with( {
		/** Type of value */
		subject: $hyoo_crus_atom_str,
		text: $hyoo_crus_atom_str,
		
		to: $hyoo_crus_atom_str,
		from: $hyoo_crus_atom_str,

		date: $hyoo_crus_atom_str,

		sended: $hyoo_crus_atom_bool,
	}) {}
	
}
