$(document).ready(function(){

    // ================= NAVBAR & BACK TO TOP =================
    $(window).scroll(function(){
        let scroll=$(this).scrollTop();
        if(scroll>50) $(".navbar").addClass("navbar-scroll");
        else $(".navbar").removeClass("navbar-scroll");

        if(scroll>300) $("#backToTop").fadeIn();
        else $("#backToTop").fadeOut();

        // Progress bar
        let scrolled=(scroll/($(document).height()-$(window).height()))*100;
        if($("#progressBar").length==0){
            $("body").prepend('<div id="progressBar" style="position:fixed;top:0;left:0;height:5px;background:#0d6efd;width:0%;z-index:10000;"></div>');
        }
        $("#progressBar").css("width",scrolled+"%");
    });

    $("#backToTop").click(function(){ $("html,body").animate({scrollTop:0},600); });

    // ================= BADGE HERO =================
    $("#Accueil h1").append(' <span class="badge bg-warning text-dark">2026</span>');
    $(".hero h1").hide().fadeIn(1500);

    // ================= TOOLTIP =================
    $('[data-bs-toggle="tooltip"]').tooltip();

    // ================= HERO BACKGROUND SLIDER =================
    let images=["../asserts/inpt.jpeg","../asserts/inpt2.jpeg"];
    let index=0;
    setInterval(function(){
        index=(index+1)%images.length;
        $(".hero").fadeOut(500,function(){
            $(this).css("background-image","linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.6)),url('"+images[index]+"')");
            $(this).fadeIn(1000);
        });
    },5000);

    // ================= EVENTS TOGGLE =================
    if($("#events").length){
        $("<button id='toggleEventsBtn' class='btn btn-primary mb-3'>Afficher / Masquer Évènements</button>").insertBefore("#events");
        $("#toggleEventsBtn").click(function(){$("#events").slideToggle(500);});
    }

    // ================= ADD NEW ACTIVITY =================
    if($("#events .row.g-4").length){
        $("<button id='addActivityBtn' class='btn btn-success mb-3 ms-2'>Ajouter Activité</button>").insertBefore("#events");
        $("#addActivityBtn").click(function(){
            let newCard = `<div class="col-md-4"><div class="card h-100 shadow-sm border-0"><div class="card-body text-center"><h4 class="card-title">Nouvelle Activité</h4><p class="card-text">Description ajoutée dynamiquement.</p></div></div></div>`;
            $("#events .row.g-4").append(newCard);
            // Premier & dernier card styling
            $("#events .row.g-4 .col-md-4:first .card").css("border","2px solid #198754");
            $("#events .row.g-4 .col-md-4:last .card").css("border","2px solid #dc3545");
        });
    }

    // ================= DELETE MEMBER =================
    $(".delete-btn").click(function(){
        let name=$(this).siblings("h4").text();
        if(name.includes("YOUSSEF HADDADI")) alert("Impossible de supprimer le leader !");
        else $(this).closest(".col-md-4").remove();
    });

    // ================= TEAM CLICK HIGHLIGHT & ALERT =================
    $("#team .card").on("click",function(){
        $("#team .card").removeClass("border-primary");
        $("#team .card .card-title").css("color","");
        $(this).addClass("border-primary");
        $(this).find(".card-title").css("color","#0d6efd");
        alert("Membre sélectionné !");
    });

    // ================= DOUBLE CLICK ENLARGE =================
    $(".card").on("dblclick",function(){
        $(this).toggleClass("enlarge-card");
    });

    // ================= SCROLL LOCK =================
    let lockShown=false;
    $(window).scroll(function(){
        if($(this).scrollTop()>300 && !lockShown){
            $("#scrollLockOverlay").fadeIn(600);
            lockShown=true;
        }
    });
    $("#removeLockBtn").click(function(){$("#scrollLockOverlay").fadeOut(600);});

    // ================= FADE IN SECTIONS =================
    $("section").css("opacity",0);
    function fadeSections(){
        $("section").each(function(){
            if($(window).scrollTop()+$(window).height()>$(this).offset().top+100){
                $(this).animate({opacity:1},1000);
            }
        });
    }
    $(window).on("scroll load",fadeSections);

    // ================= KEY PRESS DARK MODE =================
    $(document).on("keypress",function(e){
        if(e.key==="d") $("body").toggleClass("dark-mode");
    });

    // ================= HOVER ANIMATION =================
    $(".card").hover(function(){
        $(this).animate({marginTop:"-10px"},200);
    },function(){
        $(this).animate({marginTop:"0px"},200);
    });

    // ================= TOOLTIP SOCIAL ICONS =================
    $("#team .card a").hover(function(){
        $(this).attr("title","Voir profil LinkedIn").tooltip("show");
    });

});