// Site-wide helpers.

// Page name from the URL: "cv.html" -> "cv"; "" or "index.html" -> "about".
var pageName = window.location.pathname.split("/").pop().split(".")[0];
if (pageName == "index" || pageName == "") {pageName = "about";}

// Browser tab title, e.g. "cv | Yi Zhu".
document.title = pageName.toLowerCase() + " | Yi Zhu";

// Once the page is parsed: highlight the current page in the nav bar,
// and show the name in the top-left on every page except About.
function setUpNav() {
	var link = document.getElementById(pageName);
	if (link) {link.id = 'active';}
	var topName = document.getElementById("top-name");
	if (topName && pageName != "about") {
		topName.innerHTML = "<span style='font-weight: bold;'>Yi J.</span> Zhu";
	}
}
if (document.readyState == "loading") {
	document.addEventListener("DOMContentLoaded", setUpNav);
} else {
	setUpNav();
}

function appdisapp(elementID, block){
	if (document.getElementById(elementID).style.display == 'none'){
		if (block) {
			document.getElementById(elementID).style.display = 'block'
		}
		else {
			document.getElementById(elementID).style.display = 'inline'
		}
	}
	else{ 
		document.getElementById(elementID).style.display = 'none'
	}
}
