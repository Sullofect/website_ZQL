// Define item function 
function def_item(x, y, filename) {
  var item = {
    type: "picture",
    path: "./img/spectra_gas/spectra_gas_" + filename + "_strong_dered.jpeg",
    title: "Fur",
    description: "gal" + filename,
    position: {
        left: x,
        top: y
    },
  };
  return item 
}


var items_gal = [
{type: "picture", path: "./img/spectra_qso/spectra_qso.jpeg", title: "Fur", description: "qso", position: {left: 381, top: 376}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_1.jpeg", title: "Fur", description: "row6", position: {left: 372.5, top: 407}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_2.jpeg", title: "Fur", description: "row5", position: {left: 360.5, top: 340}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_3.jpeg", title: "Fur", description: "row181", position: {left: 358.5, top: 411}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_4.jpeg", title: "Fur", description: "row182", position: {left: 380.5, top: 422}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_5.jpeg", title: "Fur", description: "row7", position: {left: 362.5, top: 426}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_6.jpeg", title: "Fur", description: "row83", position: {left: 336.5, top: 401}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_7.jpeg", title: "Fur", description: "row179", position: {left: 322.5, top: 394}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_8.jpeg", title: "Fur", description: "row80", position: {left: 422.5, top: 437}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_9.jpeg", title: "Fur", description: "row4", position: {left: 276.5, top: 370}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_10.jpeg", title: "Fur", description: "row82", position: {left: 267.5, top: 350}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_11.jpeg", title: "Fur", description: "row68", position: {left: 403.5, top: 262}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_12.jpeg", title: "Fur", description: "row64", position: {left: 445.5, top: 281}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_13.jpeg", title: "Fur", description: "row140", position: {left: 412.5, top: 486}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_14.jpeg", title: "Fur", description: "row62", position: {left: 308.5, top: 264}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_15.jpeg", title: "Fur", description: "row78", position: {left: 255.5, top: 311}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_16.jpeg", title: "Fur", description: "row141", position: {left: 464.5, top: 493}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_17.jpeg", title: "Fur", description: "row81", position: {left: 240.5, top: 328}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_18.jpeg", title: "Fur", description: "row72", position: {left: 266.5, top: 279}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_19.jpeg", title: "Fur", description: "row120", position: {left: 248.5, top: 449}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_20.jpeg", title: "Fur", description: "row149", position: {left: 451.5, top: 512}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_21.jpeg", title: "Fur", description: "row35", position: {left: 271.5, top: 256}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_22.jpeg", title: "Fur", description: "row134", position: {left: 524.5, top: 469}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_23.jpeg", title: "Fur", description: "row36", position: {left: 239.5, top: 267}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_24.jpeg", title: "Fur", description: "row57", position: {left: 226.5, top: 250}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_25.jpeg", title: "Fur", description: "row162", position: {left: 298.5, top: 563}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_26.jpeg", title: "Fur", description: "row88", position: {left: 572.5, top: 312}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_27.jpeg", title: "Fur", description: "row93", position: {left: 176.5, top: 335}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_28.jpeg", title: "Fur", description: "row164", position: {left: 332.5, top: 589}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_29.jpeg", title: "Fur", description: "row27", position: {left: 409.5, top: 156}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_30.jpeg", title: "Fur", description: "row92", position: {left: 141.5, top: 327}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_31.jpeg", title: "Fur", description: "row129", position: {left: 143.5, top: 448}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_32.jpeg", title: "Fur", description: "row20", position: {left: 114.5, top: 412}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_33.jpeg", title: "Fur", description: "row1", position: {left: 147.5, top: 241}},
{type: "picture", path: "./img/spectra_gal/spectra_gal_34.jpeg", title: "Fur", description: "row13", position: {left: 107.5, top: 391}},
]

var items_gas_strong = [
{type: "picture", path: "./img/spectra_gas/spectra_gas_S1_strong_dered.jpeg", title: "Fur", description: "galS1", position: {left: 222, top: 348}},
{type: "picture", path: "./img/spectra_gas/spectra_gas_S2_strong_dered.jpeg", title: "Fur", description: "galS2", position: {left: 220, top: 318}},
{type: "picture", path: "./img/spectra_gas/spectra_gas_S3_strong_dered.jpeg", title: "Fur", description: "galS3", position: {left: 242, top: 289}},
{type: "picture", path: "./img/spectra_gas/spectra_gas_S4_strong_dered.jpeg", title: "Fur", description: "galS4", position: {left: 238, top: 255}},
{type: "picture", path: "./img/spectra_gas/spectra_gas_S6_strong_dered.jpeg", title: "Fur", description: "galS6", position: {left: 290, top: 285}},
{type: "picture", path: "./img/spectra_gas/spectra_gas_S9_strong_dered.jpeg", title: "Fur", description: "galS9", position: {left: 269, top: 187}},
{type: "picture", path: "./img/spectra_gas/spectra_gas_S10_strong_dered.jpeg", title: "Fur", description: "galS10", position: {left: 312, top: 180}},
{type: "picture", path: "./img/spectra_gas/spectra_gas_S5_strong_dered.jpeg", title: "Fur", description: "galS5", position: {left: 310, top: 222}},
{type: "picture", path: "./img/spectra_gas/spectra_gas_S8_strong_dered.jpeg", title: "Fur", description: "galS8", position: {left: 330, top: 249}},
{type: "picture", path: "./img/spectra_gas/spectra_gas_S7_strong_dered.jpeg", title: "Fur", description: "galS7", position: {left: 357, top: 270}},
{type: "picture", path: "./img/spectra_gas/spectra_gas_B1_strong_dered.jpeg", title: "Fur", description: "galB1", position: {left: 270, top: 378}},
{type: "picture", path: "./img/spectra_gas/spectra_gas_B2_new_strong_dered.jpeg", title: "Fur", description: "galB2", position: {left: 395, top: 311}},
{type: "picture", path: "./img/spectra_gas/spectra_gas_B3_new_strong_dered.jpeg", title: "Fur", description: "galB3_new", position: {left: 438.5, top: 407}},
{type: "picture", path: "./img/spectra_gas/spectra_gas_B4_new_strong_dered.jpeg", title: "Fur", description: "galB4_new", position: {left: 499.5, top: 350}},
]

var items_gas_weak = [
  {type: "picture", path: "./img/spectra_gas/spectra_gas_S1_weak_dered.jpeg", title: "Fur", description: "galS1", position: {left: 222, top: 348}},
  {type: "picture", path: "./img/spectra_gas/spectra_gas_S2_weak_dered.jpeg", title: "Fur", description: "galS2", position: {left: 220, top: 318}},
  {type: "picture", path: "./img/spectra_gas/spectra_gas_S3_weak_dered.jpeg", title: "Fur", description: "galS3", position: {left: 242, top: 289}},
  {type: "picture", path: "./img/spectra_gas/spectra_gas_S4_weak_dered.jpeg", title: "Fur", description: "galS4", position: {left: 238, top: 255}},
  {type: "picture", path: "./img/spectra_gas/spectra_gas_S6_weak_dered.jpeg", title: "Fur", description: "galS6", position: {left: 290, top: 285}},
  {type: "picture", path: "./img/spectra_gas/spectra_gas_S9_weak_dered.jpeg", title: "Fur", description: "galS9", position: {left: 269, top: 187}},
  {type: "picture", path: "./img/spectra_gas/spectra_gas_S10_weak_dered.jpeg", title: "Fur", description: "galS10", position: {left: 312, top: 180}},
  {type: "picture", path: "./img/spectra_gas/spectra_gas_S5_weak_dered.jpeg", title: "Fur", description: "galS5", position: {left: 310, top: 222}},
  {type: "picture", path: "./img/spectra_gas/spectra_gas_S8_weak_dered.jpeg", title: "Fur", description: "galS8", position: {left: 330, top: 249}},
  {type: "picture", path: "./img/spectra_gas/spectra_gas_S7_weak_dered.jpeg", title: "Fur", description: "galS7", position: {left: 357, top: 270}},
  {type: "picture", path: "./img/spectra_gas/spectra_gas_B1_weak_dered.jpeg", title: "Fur", description: "galB1", position: {left: 270, top: 378}},
  {type: "picture", path: "./img/spectra_gas/spectra_gas_B2_new_weak_dered.jpeg", title: "Fur", description: "galB2", position: {left: 395, top: 311}},
  {type: "picture", path: "./img/spectra_gas/spectra_gas_B3_new_weak_dered.jpeg", title: "Fur", description: "galB3_new", position: {left: 438.5, top: 407}},
  {type: "picture", path: "./img/spectra_gas/spectra_gas_B4_new_weak_dered.jpeg", title: "Fur", description: "galB4_new", position: {left: 499.5, top: 350}},
  ]

items_gas_strong.forEach(element => element.position.left = element.position.left + 5)
items_gas_strong.forEach(element => element.position.top = element.position.top - 5)
items_gas_weak.forEach(element => element.position.left = element.position.left + 5)
items_gas_weak.forEach(element => element.position.top = element.position.top - 5)

var options = {
  debug: false,                                                 // Display console logs (default: false)
  allowHtml: true,                                             // Allow HTML markup inside items (default: false)
  shareBox: false,                                              // Display the social media share box (default: true)
  triggerEvent: 'hover',                                       // Mouse event on the hotspots that triggers the display of items (default: hover)
  socialMedia: {                                               // Custom configuration of the social media share box (not required)
      url: "https://www.jpchateau.com/demo/interactive-image", // URL of the page to share (default: location of the page)
      text: "Clouded Leopard",                                 // Page description (default: page title)
      hashtags: ["jQuery", "cloudedLeopard"],                  // Hashtags
      twitterUsername: "jpchateau",                            // Author of the content
  }
};



// Develop mode must operate in the maximum window
$(document).keydown(function(event) {
  if (event.keyCode === 73) {
    console.log('Enter mode on');
    $.fn.setMarker = function(e, o) {
      var self = $(this);
      mouseX = e.pageX - self.offset().left - 8
      mouseY = e.pageY - self.offset().top - 8; 
      // console.log(mouseX + ' ' + mouseY)

      if (o == undefined) {
        o = $("<p>", {
          class: "clicked"
        });
        // o.html(mouseX + ' ' + mouseY);
      }
  
      var marker = o.appendTo(self.parent()).css({
        top: (e.pageY - self.offset().top) + "px",
        left: (e.pageX - self.offset().left) + "px"
      });

      // Upload videos by clicking it
      input = prompt()
      items_gas_strong.push(def_item(mouseX, mouseY, filename=input));
      console.log(items_gas_strong)

      // Load the links
      $(document).ready(function() 
      {$("#my-interactive-image_smoke").interactiveImage(items, options);
      $("#my-interactive-image_fire").interactiveImage(items, options);
      $("#my-interactive-image_flash").interactiveImage(items, options);
      $("#my-interactive-image_grenade").interactiveImage(items, options);
      });
    }}

  // Use "i" to enable click mode
  if (event.keyCode === 73) {
  $('#my-interactive-image_flash').on("click", "div", function(e) {
    $(this).setMarker(e);
    });}

  // Use "esc" to unable click mode
  if (event.keyCode === 27) {
      console.log('Enter mode off')
      $('#my-interactive-image_flash').off("click", "div")
    }

  // Use "d" to download saved items
  if (event.keyCode == 68) {
    // var localStorage = window.localStorage;
    // var foo = localStorage.getItem("bar");
    // localStorage.setItem("bar", items);
    // download(items, 'items.txt', 'text/plain');

  }

});


$(document).ready(function() {
  var s1 = $('#switch1')
  var s2 = $('#switch2')
  var s3 = $('#switch3')
  var s4 = $('#switch4')
  var ss1 = false
  var ss2 = false
  var ss3 = false
  var ss4 = false

  s1.click(function(e){
    // e.preventDefault();
    $(this).toggleClass('toggle-on');

    if (ss2 == true) {
      s2.toggleClass('toggle-on');
      $("#my-interactive-image_fire").toggle()
      $("#my-interactive-image_bg").toggle()
      $('.icon-radio-checked').removeClass('fire');
      ss2 = false
    };

    if (ss3 == true) {
      s3.toggleClass('toggle-on');
      $("#my-interactive-image_flash").toggle()
      $("#my-interactive-image_bg").toggle()
      $('.icon-radio-checked').removeClass('flash');
      ss3 = false
    };

    if (ss4 == true) {
      s4.toggleClass('toggle-on');
      $("#my-interactive-image_grenade").toggle()
      $("#my-interactive-image_bg").toggle()
      $('.icon-radio-checked').removeClass('grenade');
      ss4 = false
    ;}

    $("#my-interactive-image_smoke").toggle()
    $("#my-interactive-image_bg").toggle()
    $('.icon-radio-checked').addClass('smoke');
    if (ss1 == true) {
      $('.icon-radio-checked').removeClass('smoke');
    }
    ss1 = !ss1
  });

  s2.click(function(e){
    // e.preventDefault();
    $(this).toggleClass('toggle-on');

    if (ss1 == true) {
      s1.toggleClass('toggle-on'); 
      $("#my-interactive-image_smoke").toggle()
      $("#my-interactive-image_bg").toggle()
      $('.icon-radio-checked').removeClass('smoke');
      ss1 = false
    };

    if (ss3 == true) {
      s3.toggleClass('toggle-on'); 
      $("#my-interactive-image_flash").toggle()
      $("#my-interactive-image_bg").toggle()
      $('.icon-radio-checked').removeClass('flash');
      ss3 = false
    };

    if (ss4 == true) {
      s4.toggleClass('toggle-on'); 
      $("#my-interactive-image_grenade").toggle()
      $("#my-interactive-image_bg").toggle()
      $('.icon-radio-checked').removeClass('grenade');
      ss4 = false
    };

    $("#my-interactive-image_fire").toggle()
    $("#my-interactive-image_bg").toggle()
    $('.icon-radio-checked').addClass('fire');
    if (ss2 == true) {
      $('.icon-radio-checked').removeClass('fire');
    }
    ss2 = !ss2
  });

  s3.click(function(e){
    // e.preventDefault();
    $(this).toggleClass('toggle-on');

    if (ss1 == true) {
      s1.toggleClass('toggle-on'); 
      $("#my-interactive-image_smoke").toggle()
      $("#my-interactive-image_bg").toggle()
      $('.icon-radio-checked').removeClass('smoke');
      ss1 = false
    };

    if (ss2 == true) {
      s2.toggleClass('toggle-on'); 
      $("#my-interactive-image_fire").toggle()
      $("#my-interactive-image_bg").toggle()
      $('.icon-radio-checked').removeClass('fire');
      ss2 = false
    };

    if (ss4 == true) {
      s4.toggleClass('toggle-on'); 
      $("#my-interactive-image_grenade").toggle()
      $("#my-interactive-image_bg").toggle()
      $('.icon-radio-checked').removeClass('grenade');
      ss4 = false
    };

    $("#my-interactive-image_flash").toggle()
    $("#my-interactive-image_bg").toggle()
    $('.icon-radio-checked').addClass('flash');
    if (ss3 == true) {
      $('.icon-radio-checked').removeClass('flash');
    }
    ss3 = !ss3
  });

  s4.click(function(e){
    // e.preventDefault();
    $(this).toggleClass('toggle-on');

    if (ss1 == true) {
      s1.toggleClass('toggle-on'); 
      $("#my-interactive-image_smoke").toggle()
      $("#my-interactive-image_bg").toggle()
      $('.icon-radio-checked').removeClass('smoke');
      ss1 = false
    };

    if (ss2 == true) {
      s2.toggleClass('toggle-on'); 
      $("#my-interactive-image_fire").toggle()
      $("#my-interactive-image_bg").toggle()
      $('.icon-radio-checked').removeClass('fire');
      ss2 = false
    };

    if (ss3 == true) {
      s3.toggleClass('toggle-on'); 
      $("#my-interactive-image_flash").toggle()
      $("#my-interactive-image_bg").toggle()
      $('.icon-radio-checked').removeClass('flash');
      ss3 = false
    };

    $("#my-interactive-image_grenade").toggle()
    $("#my-interactive-image_bg").toggle()
    $('.icon-radio-checked').addClass('grenade');
    if (ss4 == true) {
      $('.icon-radio-checked').removeClass('grenade');
    }
    ss4 = !ss4
  })
});

// Plugin activation
$(document).ready(function() {
  $('.interactive-image').addClass('bg');
  $("#my-interactive-image_smoke").interactiveImage(items_gal, options);
  $("#my-interactive-image_fire").interactiveImage({}, options);
  $("#my-interactive-image_flash").interactiveImage(items_gas_strong, options);
  $("#my-interactive-image_grenade").interactiveImage(items_gas_weak, options);
  $("#my-interactive-image_bg").interactiveImage({}, options);
});


// // Plugin activation
// $(document).ready(function() {
//   $("#my-interactive-image").interactiveImage(items, options);
// });

// $(document).ready(function(e) {
//   $('#my-interactive-image').rwdImageMaps();
// });

// $(window).resize(function() {
//   $('#my-interactive-image').off();
//   console.log('window was resized');
//   image_width = $("#myDiv-1").width()
//   image_height = $("#myDiv-1").height()
//   // ratio = $("#myDiv-1").attr('height')
//   // console.log(ratio)
//   console.log(image_width)
//   console.log(image_height)
//   width_scale = image_width / 1024;
//   height_scale =  image_height / 1024;

//   var items_ex = null
//   items_ex = items
//   // $window = $(window);
//   // var windowWidth = $window.width();
//   // console.log(windowWidth);
//   // var position = items[0].position.left * width_scale
//   items_ex[0].position.left = items[0].position.left * width_scale
//   items_ex[0].position.top = items[0].position.top * height_scale
//   items_ex[2].position.left = items[2].position.left * width_scale
//   items_ex[2].position.top = items[2].position.top * height_scale
//   // items_ex[2].position.left = items[0].position.left * width_scale
//   // items_ex[2].position.top = items[0].position.top * height_scale

//   // console.log(items[0].position.left)
//   // console.log(items[0].position.top)
//   // console.log(items_ex)
//   $("#my-interactive-image").interactiveImage(items_ex, options);
//   // $('#my-interactive-image').off();
//   // $(document).ready(function() {
//   //   // $("#my-interactive-image").interactiveImage(items_1, options);
//   //   // $('#my-interactive-image').off();
//   //   $("#my-interactive-image").interactiveImage(items_ex, options);
//   // });
// });