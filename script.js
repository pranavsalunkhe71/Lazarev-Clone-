function LocoMotiveAnimation(){
    gsap.registerPlugin(ScrollTrigger);

const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,


  tablet: { smooth: true },


  smartphone: { smooth: true }
});
locoScroll.on("scroll", ScrollTrigger.update);

ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length
      ? locoScroll.scrollTo(value, 0, 0)
      : locoScroll.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return {
      top: 0,
      left: 0,
      width: window.innerWidth,
      height: window.innerHeight
    };
  }


});




ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

ScrollTrigger.refresh();

}











function NavAnimation() {

    let nav = document.querySelector("nav");
    gsap.set("#nav-elements h5 span", {
        y: 25
    });

    nav.addEventListener("mouseenter", () => {

        let tl = gsap.timeline();
        tl.to("#nav-bottom", {
            height: "25vh",
            duration: 0.4
        })
        tl.to("#nav-elements h5", {
            display: "block",
            duration: 0.1
        })
        tl.to("#nav-elements h5 span", {
            y: 0,
            duration: 0.4,
            stagger: {
                amount: 0.7
            }
        })

    })
    nav.addEventListener("mouseleave", () => {

        let tl = gsap.timeline();

        tl.to("#nav-elements h5 span", {
            y: 25,
            duration: 0.3,
            stagger: {
                amount: 0.2
            }
        })

        tl.to("#nav-elements h5", {
            display: "none",
            duration: 0.1
        })
        tl.to("#nav-bottom", {
            height: "0vh",
            duration: 0.4
        })

    })

}








function Page2Animation() {

    let right_elem = document.querySelectorAll(".right-elem");
    let right_elem_img = document.querySelectorAll(".right-elem img");

    right_elem.forEach((elem) => {
        elem.addEventListener("mouseenter", () => {
            gsap.to(elem.children[1], {
                opacity: 1,
                scale: 1
            })

        })

        elem.addEventListener("mouseleave", () => {
            gsap.to(elem.children[1], {
                opacity: 0,
                scale: 0
            })


        })
        elem.addEventListener("mousemove", (dets) => {


            gsap.to(elem.children[1], {
                x: dets.x - elem.getBoundingClientRect().x - 50,
                y: dets.y - elem.getBoundingClientRect().y - 150
            })

        })

    })
}








function page3Animation() {

    let movable_showreel_btn = document.querySelector("#page3-center h5");
    let showreelVideoBox = document.querySelector("#showreelvideo");
    let video = document.querySelector("#showreelvideo video");
    let page3 = document.querySelector("#page3");
    let page3_center = document.querySelector("#page3-center");


    movable_showreel_btn.addEventListener("click", () => {
        video.play();
        gsap.to(showreelVideoBox, {
            transform: "scaleX(1) scaleY(1)",
            opacity: 1
        })
        gsap.to(page3_center, {

            opacity: 0
        })
    })
    video.addEventListener("click", () => {
        video.pause();
        gsap.to(showreelVideoBox, {
            transform: "scaleX(0.7) scaleY(0)",
            opacity: 0
        })
        gsap.to(page3_center, {

            opacity: 1
        })
    })

    gsap.set(page3_center, {
        xPercent: -50,
        yPercent: -50
    })

    page3.addEventListener("mousemove", (dets) => {
        let rect = page3.getBoundingClientRect();

        gsap.to(page3_center, {
            left: dets.clientX - rect.left,
            top: dets.clientY - rect.top,
            duration: 0.5,
            ease: "power3.out",
        })
    })



}








function page4Animation() {
    const maindiv = document.querySelector("#last-box-second-half");
    const maindivimg = maindiv.querySelector("img");
    const buttons = document.querySelectorAll(".last-box-button");
    const imgbox = document.querySelector("#last-box-second-half-text");
    const h6 = document.querySelector("#last-box-second-half-text h6");
    const icon = imgbox.querySelector("img");
    const TopBox = document.querySelectorAll(".top-box");


    TopBox.forEach(showvideo => {
        const TopBoxVideo = showvideo.querySelector("video")
        showvideo.addEventListener("mouseenter", () => {
            TopBoxVideo.currentTime = 0;
            TopBoxVideo.play();
            gsap.to(TopBoxVideo, {
                opacity: 1,
                duration: 0.3
            })


        })
        showvideo.addEventListener("mouseleave", () => {
            TopBoxVideo.pause();
            TopBoxVideo.currentTime = 0;
            gsap.to(TopBoxVideo, {
                opacity: 0,
                duration: 0.3
            })


        })
    });


    buttons.forEach((btn) => {

        btn.addEventListener("mouseenter", () => {

            gsap.to(btn.querySelector("p"), {
                backgroundColor: "#0da34e",
                border: "2px solid #0da34e",
                color: "white",
                duration: 0.3
            });

            gsap.to(btn.querySelector("i"), {
                backgroundColor: "#0da34e",
                border: "2px solid #0da34e",
                color: "white",
                duration: 0.3
            });

        });

        btn.addEventListener("mouseleave", () => {

            gsap.to(btn.querySelector("p"), {
                backgroundColor: "white",
                border: "2px solid white",
                color: "black",
                duration: 0.3
            });

            gsap.to(btn.querySelector("i"), {
                backgroundColor: "white",
                border: "2px solid white",
                color: "black",
                duration: 0.3
            });

        });

    });



    maindivimg.addEventListener("mouseenter", () => {
        gsap.to(maindivimg, {
            scale: 1.2,
            duration: 0.3,

        });

    });
    maindivimg.addEventListener("mouseleave", () => {
        gsap.to(maindivimg, {
            scale: 1,
            duration: 0.3
        });

    });



    h6.addEventListener("mouseenter", () => {
        gsap.to(maindivimg, {
            scale: 1.2,
            duration: 0.3
        });

    });
    h6.addEventListener("mouseleave", () => {
        gsap.to(maindivimg, {
            scale: 1,
            duration: 0.3
        });

    });

}








function page5Animation() {

    const Page5VideoAndText = document.querySelectorAll(".Page5VideoAndText");
    const Page5VideoAnimation = document.querySelectorAll(".Page5VideoAnimation")


    Page5VideoAnimation.forEach(element => {
        const video = element.querySelector("video");
        element.addEventListener("mouseenter", () => {
            video.currentTime = 0;
            video.play();
            gsap.to(video, {
                height: "68vh",
                duration: 0.3,
                ease: "power2.out",


            });
            gsap.to(element, {
                borderTopColor: "white",
                duration: 0.3
            });
        })
        element.addEventListener("mouseleave", () => {
            video.currentTime = 0;
            video.pause();
            gsap.to(video, {
                height: "60%",
                duration: 0.3,
                ease: "power2.out",
                border: "none"
            });
            gsap.to(element, {
                borderTopColor: "transparent",
            })

        })
    });






}













/* function page7Animation(){
    let page7LowerBoxContent = document.querySelectorAll("#Page7-ProductStrategy p");
  
          gsap.to(page7LowerBoxContent,{
        x:180,
        duration:1,
        stagger:{
            amount:-0.7
        },
        scrollTrigger:{
            trigger:".page7LowerBoxContent",
            scroller:"body",
            markers:true,
            start:"top 80%",
            end:"top -80%",
            scrub:true
    }
    })
    
    
  
} */

    function page7Animation(){
    let page7LowerBoxContent = document.querySelectorAll(".page7LowerBoxContent p");
  
          gsap.to(page7LowerBoxContent,{
        x:0,
        duration:1,
        scrollTrigger : {
            trigger:".page7LowerBoxContent",
          scroller: "#main",
            // markers:true,
            start:"top 80%",
            end:"top 10%",
            scrub:true
                }
    })
    
    
  
} 



function LoadingAnimation(){
   var tl = gsap.timeline();
   tl.from("#page1",{
   opacity:0,
   duration:0.3,
   delay:0.2
   })
   tl.from("#page1",{
    transform:"scaleX(0.7) scaleY(0.2) translateY(30%)",
    borderRadius : "100px",
    duration:2,
    ease:"expo.out"
   })
   tl.from("#page1 h1 ,#page1 p , #page1 div",{
    opacity:0,
    stagger:0.2,
    duration:0.5
   }  )
}







LocoMotiveAnimation(); //because of this the sticky would not work
NavAnimation();
Page2Animation();
page3Animation();
page4Animation();
page5Animation();
page7Animation();
LoadingAnimation();
