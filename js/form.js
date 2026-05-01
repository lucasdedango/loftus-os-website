function cc(champ,etat){
	if (document.all) champ.className = etat;
}
function checkAccept(frm){
	if(frm.elements['accept'].checked==false)
	{
		alert('Vous devez accepter les Conditions Generales d\'Utilisation avant de vous abonner');
		return false;
	}
	else
	{
		return true;
	}
	
}
function verifTrial(frm) {
	if (frm.elements['password'].value == "") {
		alert ("Veuillez saisir un mot de passe svp");
		frm.elements['password'].focus();
		return false;
	}
	if (frm.elements['password'].value.length < 4 ) {
		alert ("Veuillez saisir un mot de passe d'au moins 4 caracteres svp");
		frm.elements['password'].focus();
		return false;
	}
	if (frm.elements['password'].value == frm.elements['pass'].value)
	{
		alert ("Le mot de passe que vous avez choisi est identique a votre precedent mot de passe");
		frm.elements['password'].value = "";
		frm.elements['password2'].value = "";
		frm.elements['password'].focus();
		return false;
	}		
	if (frm.elements['password2'].value == "") {
		alert ("Veuillez confirmer votre mot de passe svp");
		frm.elements['password2'].focus();
		return false;
	}
	if (frm.elements['password'].value != frm.elements['password2'].value)
	{
		alert ("Les mots de passe saisis sont differents, veuillez les modifier svp");
		frm.elements['password'].value = "";
		frm.elements['password2'].value = "";
		frm.elements['password'].focus();
		return false;
	}	
}
function resetForm(frm){
alert(frm.name);
frm.reset();
frm.elements['email'].focus();
//return false;
}
function verifAboAudiotel(frm){	
	for(var i=1; i<=frm.elements['duree'].value; i++) 
	{
		if (frm.elements['code['+i+']'].value == "")
		{
			alert ("Veuillez saisir le code "+i+" svp");
			frm.elements['code['+i+']'].focus();
			return false;
		}
	}	
}