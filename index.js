 $(function(){
             $("#navbar").load("navbar.html");

              $("#cat-image-click").click(function() {
         $(".cat-image")
         .fadeIn(800)
         .delay(1000) 
         .fadeOut(800);
         });
});


