const helper=`    // Gentle mode-change feedback without an initial jump or forced layout restart.
    const rowRevealId = 'booking-row-reveal';
    const reducedModeMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function cancelModeTransition() {
        for (const animation of form.getAnimations({ subtree: true })) {
            if (animation.id === rowRevealId) animation.cancel();
        }
    }
    reducedModeMotion.addEventListener('change', () => {
        if (reducedModeMotion.matches) cancelModeTransition();
    });
    function animateModeChange() {
        if (!modal.classList.contains('is-open') || reducedModeMotion.matches || !form.animate) return;
        const groups = form.querySelectorAll(':scope > .booking-form-row, :scope > .booking-field, :scope > .booking-submit-btn');
        let delay = 0;
        for (const group of groups) {
            if (!group.getClientRects().length) continue;
            const previous = group.getAnimations().find(animation => animation.id === rowRevealId);
            const opacity = previous ? getComputedStyle(group).opacity : .25;
            previous?.cancel();
            const reveal = group.animate([{ opacity }, { opacity: 1 }], {
                duration: 210, delay, easing: 'ease-out', fill: 'backwards'
            });
            reveal.id = rowRevealId;
            delay += 24;
        }
    }

`;
function smoothBookingMotion(script){
 if(script.includes(helper))return script;
 const previous=/    \/\/ Gentle mode-change feedback[^\n]*\r?\n[\s\S]*?(?=    function setActiveTab\(active\) \{)/;
 if(previous.test(script))return script.replace(previous,()=>helper);
 const old=/            form\.classList\.remove\("is-switching"\);\r?\n            void form\.offsetWidth; \/\/ restart the animation\r?\n            form\.classList\.add\("is-switching"\);/;
 if(!old.test(script)||!script.includes('    function setActiveTab(active) {'))throw Error('Expected booking mode switch hook');
 return script.replace(old,'            animateModeChange();').replace('    function setActiveTab(active) {',helper+'    function setActiveTab(active) {');
}
module.exports={smoothBookingMotion};
