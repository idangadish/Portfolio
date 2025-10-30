
$("#cat-image-click").click(function() {
         $(".cat-image")
         .fadeIn(800)
         .delay(1000) 
         .fadeOut(800);
         });


$("#hamburger").click(function() {
  $("#sidebar").toggleClass("active");
   $("main").toggleClass("shifted")
});

 $(".menu-item").click(function() {
        const target = $(this).data("tooltip"); 
        const section = $("#" + target.toLowerCase()); 
        
        if(section.length) {
            $("html, body").animate({
                scrollTop: section.offset().top
            }, 200); 
        }
    });

$(window).on("scroll", function() {
    $(".scroll-left, .scroll-right, .scroll-top, .scroll-bottom").each(function() {
        const top_of_element = $(this).offset().top;
        const bottom_of_window = $(window).scrollTop() + $(window).height();

        if(bottom_of_window > top_of_element + 50) {
            $(this).addClass("active");
        }
    });
});



