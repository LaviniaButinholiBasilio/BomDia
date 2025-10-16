const crttLoveTl = () => {
    const move = 0;
    const boom = 200;
    const easing = "sin.inOut";
    const easingBoom = "sin.in";
    const easingOut = "sin.out";
    const opts = {
        duration: move,
        easing: easing,
        opacity: 1
    };
    const delta = 150;

    return new mojs.TimeLine().add([

        new mojs.Tween({
            duration: move,
            onComplete: () => {
                const letters = document.querySelectorAll('.letter, .emoji');
                const subtitle = document.querySelector('.subtitle');

                letters.forEach((el, index) => {

                    const shape = new mojs.Html({
                        el : el,
                        opacity: { 1 : 0 },
                        y: { 50 : 0 },
                        scale:{ 0: 1.2, 1: 1 },
                        duration: boom * 2,
                        easing: easingOut,
                        delay: index * delta
                    }).play();
                });
                const subtitleAnim = new mojs.Html({
                    el : subtitle,
                    opacity: { 0: 1 },
                    y: { 30: 0 },
                    duration: 800,
                    easing: easingOut,
                    delay: letters.length * delta + 200
                }).play();
            }
        })
    ]);
};

window.addEventListener('load', () => {
    crttLoveTl().play();
});
