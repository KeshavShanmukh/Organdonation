function verifyOption() {
	const selectedOption = document.getElementById("Organ").value;

	switch (selectedOption) {
		case "l_lung":
			href ="C:\Users\P.KESHAV\Desktop\OneDrive\keshav 2-2\HTML project\request1.html";
			break;
		case "r_lung":
			href = "C:\Users\P.KESHAV\Desktop\OneDrive\keshav 2-2\HTML project\request1.html";
			break;
		case "heart":
		    href = "C:\Users\P.KESHAV\Desktop\OneDrive\keshav 2-2\HTML project\request1.html";
			break;
        case "eyes":
			window.location.href = "C:\Users\P.KESHAV\Desktop\OneDrive\keshav 2-2\HTML project\request1.html";
			break;
        case "blood":
             window.location.href = "C:\Users\P.KESHAV\Desktop\OneDrive\keshav 2-2\HTML project\request1.html";
            break;
        case "liver":
            window.location.href = "C:\Users\P.KESHAV\Desktop\OneDrive\keshav 2-2\HTML project\request1.html";
            break;
        case "l_kidney":
            window.location.href = "C:\Users\P.KESHAV\Desktop\OneDrive\keshav 2-2\HTML project\request1.html";
            break;
        case "r_kidney":
            window.location.href = "C:\Users\P.KESHAV\Desktop\OneDrive\keshav 2-2\HTML project\request1.html";
            break;
		default:
			alert('Invalid option selected');
	}
}
