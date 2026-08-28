/* =========================
   CHARACTER DATA
========================= */

var characters = {

    noe: {

        name:"Logic Witch — Noe",

        description:
        "The Problem Solver. Learn C# through logic, reasoning, and problem-solving."

    },


    raynan: {

        name:"Data Witch — Raynan",

        description:
        "The Keeper of Knowledge. Learn C# through variables, data, and information."

    },


    precy: {

        name:"Codeweaver Witch — Precy",

        description:
        "The Master of Syntax. Learn C# through syntax and programming structure."

    },


    bea: {

        name:"Ember Witch — Bea",

        description:
        "The Challenge Master. Learn C# through practice, challenges, and competition."

    },


    joses: {

        name:"Logicraft Witch — Joses",

        description:
        "The Creative Builder. Learn C# through applications and creative solutions."

    }

};


/* =========================
   ELEMENTS
========================= */

var introVideoScreen =
    document.getElementById("introVideoScreen");

var storyVideo =
    document.getElementById("storyVideo");

var characterScreen =
    document.getElementById("characterScreen");

var characterCards =
    document.querySelectorAll(".character-card");

var selectedName =
    document.getElementById("selectedName");

var selectedDescription =
    document.getElementById("selectedDescription");

var continueButton =
    document.getElementById("continueButton");


/* =========================
   VIDEO END
========================= */

storyVideo.addEventListener(
    "ended",
    function(){

        introVideoScreen.classList.add(
            "fade-out"
        );


        setTimeout(function(){

            introVideoScreen.style.display =
                "none";

            characterScreen.style.display =
                "block";

            window.scrollTo({
                top:0,
                behavior:"smooth"
            });

        },1000);

    }
);


/* =========================
   CHARACTER SELECTION
========================= */

characterCards.forEach(function(card){

    card.addEventListener(
        "click",
        function(){

            characterCards.forEach(
                function(otherCard){

                    otherCard.classList.remove(
                        "selected"
                    );

                }
            );


            card.classList.add("selected");


            var character =
                card.getAttribute(
                    "data-character"
                );


            var data =
                characters[character];


            selectedName.textContent =
                data.name;


            selectedDescription.textContent =
                data.description;


            continueButton.disabled =
                false;


            /* =========================
               SAVE CHARACTER
            ========================= */

            localStorage.setItem(
                "selectedCharacter",
                character
            );

        }
    );

});


/* =========================
   CONTINUE TO BOOK 1
========================= */

continueButton.addEventListener(
    "click",
    function(){

        var selectedCharacter =
            localStorage.getItem(
                "selectedCharacter"
            );


        if(selectedCharacter){

            window.location.href =
                "book1.html";

        }

    }
);

