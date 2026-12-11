// sitemap

function showPage(pageName) {

    document.getElementById("home").style.display = "none";
    document.getElementById("about").style.display = "none";
    document.getElementById("houses").style.display = "none";

    document.getElementById("gryffindor").style.display = "none";
    document.getElementById("hufflepuff").style.display = "none";
    document.getElementById("ravenclaw").style.display = "none";
    document.getElementById("slytherin").style.display = "none";

    document.getElementById("spells").style.display = "none";
    document.getElementById("characters").style.display = "none";
    document.getElementById("gallery").style.display = "none";
    document.getElementById("contact").style.display = "none";
    document.getElementById("sitemap").style.display = "none";

    document.getElementById(pageName).style.display = "block";

    window.scrollTo(0, 0);

}

// form

function sendMessage() {

    var name = document.getElementById("visitorName").value;

    var email = document.getElementById("visitorEmail").value;

    var message = document.getElementById("visitorMessage").value;


    var confirmation = confirm(
        "Are you sure you want to send this message?"
    );


    if (confirmation == true) {

        alert(
            "Thank you, " + name +
            "! Your message has been received."
        );

    } else {

        alert("Your message has not been sent.");

    }

    return false;

}

// menu untuk tampilan HP

function toggleMenu() {

    document.querySelector(".sidebar").classList.toggle("open");

}

var menuButtons = document.querySelectorAll(".sidebar > button");

for (var i = 0; i < menuButtons.length; i++) {

    if (!menuButtons[i].classList.contains("menu-toggle")) {

        menuButtons[i].addEventListener("click", function () {

            document.querySelector(".sidebar").classList.remove("open");

        });

    }

}
