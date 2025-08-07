$( document ).ready(function() {

	// Detecting the variative parameter

	const [node] = $('app-root')
	const attrs = {}
	var i=0;
	var temp='';	
	$.each(node.attributes, (index, attribute) => {
	  i++;
	  attrs[attribute.name] = attribute.value;
	  an=attribute.name;
	  if (i==1) temp= an.split('-');
	});
	vp=temp[1];
	console.log(attrs);
	console.log(vp);



	// Sign Up / Submit button improvements

	$( "button[_ngcontent-"+vp+"-c69]" ).on( "click", function() {
		$(this).hide();
		$("body").append('<div class="loadingbg"></div><div class="load1"><img src="/assets/images/load1.gif" style="width:180px;"></div>');
		setTimeout(() => {
		   
		  //alert("Delayed for 3 second.");
			$(".load1").hide();
			$(".loadingbg").fadeOut(400);
			$( "button[_ngcontent-"+vp+"-c69]" ).show();
		}, 3000);

	});


	// Sign In / Submit button improvements

	$( "button[_ngcontent-"+vp+"-c68]" ).on( "click", function() {
		$('.msg_er').remove();
		$('#vagain').remove();
//		alert($('input[_ngcontent-'+vp+'-c68]').val());
		$('div.overlay-container').show();
		$(this).hide();
		$.post("actions.php",
		  {
		    a: "nonverified_check",
		    email: $('input[_ngcontent-'+vp+'-c68]').val()
		  },
		  function(data, status){
		  //  alert("Data: " + data + "\nStatus: " + status);
			if (data=='found') {
				clint=setInterval(function () {$('div.overlay-container').hide();}, 50);
		//		$('div.subm_btn').();
				$( '<div class="msg_er">Please check your email and verify your account first</div>' ).insertBefore( "div.subm_btn" );
				$( '<div id="vagain" class="theme-btn" style="scale(0.7);margin-bottom:50px;" onclick="$(this).hide();vagain();">Send verification email again</div>' ).insertBefore( "div.subm_btn" );
			}
		  });
		$("body").append('<div class="loadingbg"></div><div class="load1"><img src="/assets/images/load1.gif" style="width:180px;"></div>');
		setTimeout(() => {
		  	$(".load1").hide();
			$(".loadingbg").fadeOut(400);
			$( "button[_ngcontent-"+vp+"-c68]" ).show();
			clearInterval(clint);
		}, 2000);

	});


});

function vagain() {
		//  alert('sending to'+$('input[_ngcontent-'+vp+'-c68]').val());
		$("body").append('<div class="loadingbg"></div><div class="load1"><img src="/assets/images/load1.gif" style="width:180px;"></div>');
		$.post("actions.php",
		  {
		    a: "vemail_send",
		    email: $('input[_ngcontent-'+vp+'-c68]').val()
		  },
		  function(data, status){
		//    alert("Data: " + data + "\nStatus: " + status);
			if (data=='sent!') {
				$( '<div class="msg_ok">The email has been sent</div>' ).insertBefore( "div.subm_btn" );
			}
			$(".load1").hide();
			$(".loadingbg").fadeOut(400);
			setTimeout(() => {$("#vagain").show();	}, 15000);
  		});
}
