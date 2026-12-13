
class VideoPlayer extends HTMLElement{

    #shadow;#video;#subtitles;#allControls;#playPauseButton;#volumeButton;#totalTime;#remainingTime;#ccButton;#settingsButton;#fullscreenButton;#ccMenu;#ccList;#smMain;#sources;#progressInput;#settingsMenu;#fontFamilyList;#fontColorList;#fontWeightList;#backgroundOpacityInput;#fontOpacityInput;#fontSizeInput;#subtitlesPositionInput;#volumeInput;#playbackSpeedInput;#volume;#currentPlaybackSpeed;#currentSubtitles;#currentTime;#timer;#changedSource;#shouldPlay;

    constructor(){
        super();

        this.#shadow = this.attachShadow({ mode: 'closed', delegatesFocus: true, slotAssignment: 'manual' });

        this.#shadow.innerHTML=`<link rel="stylesheet" href="video-player.css">
        <video id="v" tabindex="0"></video>
        <div id="error-card" class="hidden"></div>
        <div id="wrapper">
            <div id="subtitles" class="visible hidden"></div>
            <div id="all-controls" class="visible hidden">
                <div class="range-wrapper">
                    <progress id="progress-p" value="0"></progress>
                    <input id="progress" type="range" step="any">
                </div>

                <div id="custom-controls">
                    <button id="play-pause-button" class="play"></button>
                    <button id="volume-button">
                        <div class="range-wrapper">
                            <progress id="volume-p" max="100" value="100"></progress>
                            <input type="range" id="volume" class="value" value="100">
                        </div>
                    </button>
                    <div id="time">
                        <div id="remaining"></div> 
                        <div id="total" style="white-space:pre"></div>
                    </div>
                    <button id="cc-button"></button>
                    <button id="settings-button"></button>
                    <button id="fullscreen-button" class="fullscreen"></button>

                    <div id="cc-menu" class="visible hidden">
                        <div id="ccm-main" data-menu-type="l">
                            <button id="cc-options">Options</button>
                            <div id="cc-list" class="list">
                                <button id="off" class="selected">Off</button>
                            </div>
                        </div>
                        <div id="cc-options-menu" class="hidden">
                            <div id="ccom-main" data-menu-type="l">
                                <button id="back-cc" class="back-button">Options</button>
                                <div id="cc-option-list" class="list">
                                    <button data-menu="font-family-menu">Font family</button>
                                    <button data-menu="font-size-menu">Font size</button>
                                    <button data-menu="font-color-menu">Font color</button>
                                    <button data-menu="font-opacity-menu">Font opacity</button>
                                    <button data-menu="font-style-menu">Font style</button>
                                    <button data-menu="background-opacity-menu">Background opacity</button>
                                    <button data-menu="position-menu">Position</button>
                                    <button id="reset-options">Reset</button>
                                </div>
                            </div>

                            <div id="font-family-menu" class="hidden" data-menu-type="l">
                                <button class="back-button">Font family</button>
                                <div id="font-family" class="list">
                                    <button data-font="sans-serif" style="font-family: sans-serif" class="selected">Sans-Serif</button>
                                    <button data-font="serif" style="font-family: serif">Serif</button>
                                    <button data-font="monospace" style="font-family: monospace">Monospace</button>
                                </div>
                            </div>

                            <div id="font-size-menu" class="hidden" data-menu-type="r">
                                <button class="back-button">Font size</button>
                                <div class="range-value-setter">
                                    <div id="current-font-size">100%</div>
                                    <div class="range-wrapper">
                                        <progress id="font-size-p" max="125" value="25"></progress>
                                        <input type="range" id="font-size" class="value" min="75" max="200" step="25" value="100">
                                    </div>
                                </div>
                            </div>

                            <div id="font-color-menu" class="hidden" data-menu-type="l">
                                <button class="back-button">Font color</button>
                                <div id="font-color" class="list">
                                    <button data-color="white" style="color: white" class="selected">White</button>
                                    <button data-color="yellow" style="color: yellow">Yellow</button>
                                    <button data-color="lime" style="color: lime">Green</button>
                                </div>
                            </div>

                            <div id="font-opacity-menu" class="hidden" data-menu-type="r">
                                <button class="back-button">Font opacity</button>
                                <div class="range-value-setter">
                                    <div id="current-font-opacity">100%</div>
                                    <div class="range-wrapper">
                                        <progress id="font-opacity-p" max="75" value="75"></progress>
                                        <input type="range" id="font-opacity" class="value" min="25" max="100" step="5" value="100">
                                    </div>
                                </div>
                            </div>

                            <div id="font-style-menu" class="hidden" data-menu-type="l">
                                <button class="back-button">Font style</button>                                
                                <div id="font-weight" class="list">
                                    <button data-weight="normal" style="font-weight: normal" class="selected">Normal</button>
                                    <button data-weight="bold" style="font-weight: bold">Bold</button>
                                </div>
                            </div>

                            <div id="background-opacity-menu" class="hidden" data-menu-type="r">
                                <button class="back-button">Background opacity</button>
                                <div class="range-value-setter">
                                    <div id="current-background-opacity">50%</div>
                                    <div class="range-wrapper">
                                        <progress id="background-opacity-p" max="100" value="50"></progress>
                                        <input type="range" id="background-opacity" class="value" min="0" max="100" step="5" value="50">
                                    </div>
                                </div>
                            </div>

                            <div id="position-menu" class="hidden" data-menu-type="r">
                                <button class="back-button">Position</button>
                                <div class="range-value-setter">
                                    <div id="current-position">20px</div>
                                    <div class="range-wrapper">
                                        <progress id="position-p" max="100" value="20"></progress>
                                        <input type="range" id="position" class="value" min="0" max="100" value="20">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div id="settings-menu" class="visible hidden">
                        <div id="sm-main" class="list" data-menu-type="l">
                            <button id="sources-button">Sources</button>
                            <button id="playback-speed-button">Playback speed</button>
                        </div>

                        <div id="sources-menu" class="hidden" data-menu-type="l">
                            <button class="back-button">Sources</button>
                            <div id="sources" class="list"></div>
                        </div>

                        <div id="playback-speed-menu" class="hidden" data-menu-type="r">
                            <button id="back-source" class="back-button">Playback speed</button>
                            <div class="range-value-setter">
                                <div id="current-speed">1x</div>
                                <div class="range-wrapper">
                                    <progress id="speed-p" max="175" value="75"></progress>
                                    <input type="range" id="speed" class="value" min="25" max="200" step="25" value="100">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `;

        this.#video=this.#getById('v');
        this.#subtitles = this.#getById('subtitles');
        this.#allControls = this.#getById('all-controls');
        this.#playPauseButton = this.#getById('play-pause-button');
        this.#volumeButton = this.#getById('volume-button');
        this.#totalTime = this.#getById('total');
        this.#remainingTime = this.#getById('remaining');
        this.#ccButton = this.#getById('cc-button');
        this.#settingsButton = this.#getById('settings-button');
        this.#fullscreenButton = this.#getById('fullscreen-button');

        this.#ccMenu = this.#getById('cc-menu');
        this.#ccList = this.#getById('cc-list');

        this.#smMain = this.#getById('sm-main');
        this.#sources = this.#getById('sources');

        this.#progressInput = this.#getById('progress');
        this.#settingsMenu = this.#getById('settings-menu');
        this.#fontFamilyList = this.#getById('font-family');
        this.#fontColorList = this.#getById('font-color');
        this.#fontWeightList = this.#getById('font-weight');
        this.#backgroundOpacityInput = this.#getById('background-opacity');
        this.#fontOpacityInput = this.#getById('font-opacity');
        this.#fontSizeInput = this.#getById('font-size');
        this.#subtitlesPositionInput = this.#getById('position');

        this.#volumeInput = this.#getById('volume');
        this.#playbackSpeedInput = this.#getById('speed');

        this.#volume=100;
        this.#currentPlaybackSpeed=100;
        
        this.#currentSubtitles=this.#currentTime=this.#timer=null;

        this.#changedSource=this.#shouldPlay=false;
    }

    #getById(id){
        return this.#shadow.getElementById(id);
    }

    #padIfNeeded(number){
        return number<10?`0${number}`:`${number}`;
    }

    #getFormatedTime(timeInSeconds, needHour=false){
        let timeString;
        if(timeInSeconds>=3600 || needHour){
            timeString = `${Math.floor(timeInSeconds/3600)}:${this.#padIfNeeded(Math.floor((timeInSeconds%3600)/60))}:${this.#padIfNeeded(timeInSeconds%60)}`;
        } else{
            timeString = `${Math.floor(timeInSeconds/60)}:${this.#padIfNeeded(timeInSeconds%60)}`;
        }
        return timeString;
    }

    #playOrPause(){
        this.#playPauseButton.classList.toggle('pause');
        this.#shouldPlay=!this.#shouldPlay;
        if(this.#video.paused){
            this.#video.play();
        }else{
            this.#video.pause();
        }
    }

    #toggleFullscreen(){
        if(!document.fullscreenElement){
            this.requestFullscreen();
        }else{
            document.exitFullscreen();
        }
    }

    #cuechangeHandler(cue){
        let active=cue.track.activeCues;

        if(!active || active.length===0){
            this.#subtitles.classList.add('hidden');
        }else{
            this.#subtitles.innerHTML=Array.from(active).map((cue)=>cue.text).join('\n');
            this.#subtitles.classList.remove('hidden');
        }
    }

    #closeMenu(menu){
        if(menu.id==='settings-menu'){
            if(menu.querySelector(':scope > :not(.hidden)')!==menu.firstElementChild){
                menu.querySelector(':scope > :not(.hidden)').classList.add('hidden')
                menu.firstElementChild.classList.remove('hidden');
            }
        } else{
            if(!menu.lastElementChild.classList.contains('hidden')){
                if(menu.lastElementChild.querySelector(':scope > :not(.hidden)')!==menu.lastElementChild.firstElementChild){
                    menu.lastElementChild.querySelector(':scope > :not(.hidden)').classList.add('hidden')
                    menu.lastElementChild.firstElementChild.classList.remove('hidden');
                }
                menu.lastElementChild.classList.add('hidden');
                menu.firstElementChild.classList.remove('hidden');
            }
        }
        menu.classList.add('hidden');
    }

    #closeMenuIfCase(clickedOn){
        const openedMenu = !this.#ccMenu.classList.contains('hidden')?this.#ccMenu:!this.#settingsMenu.classList.contains('hidden')?this.#settingsMenu:null;
        if(openedMenu && !openedMenu.contains(clickedOn)){
            this.#closeMenu(openedMenu);

            if(this.#timer){
                clearTimeout(this.#timer);
            }
            this.#timer=setTimeout(()=>{        
                this.#allControls.classList.add('hidden');
            },3000);
        }
    }

    #menuNavigationHandler(event){
        const menu = (!this.#ccMenu.classList.contains('hidden')?this.#ccMenu:this.#settingsMenu).querySelector('[data-menu-type]:not(.hidden)');
        if(event.shiftKey && event.key==='Tab'){
            if(menu.id==='sm-main' && event.target==this.#smMain.firstElementChild){
                event.preventDefault();
                this.#smMain.lastElementChild.focus();
            }else if(menu.dataset.menuType==='l' && event.target==menu.firstElementChild){
                event.preventDefault();
                menu.lastElementChild.lastElementChild.focus();
            }else if(menu.dataset.menuType==='r' && event.target==menu.firstElementChild){
                event.preventDefault();
                menu.lastElementChild.lastElementChild.lastElementChild.focus();
            }
        }else if(event.key==='Tab'){
            if(menu.id==='sm-main' && event.target==this.#smMain.lastElementChild){
                event.preventDefault();
                this.#smMain.firstElementChild.focus();
            }else if(menu.dataset.menuType==='l' && event.target==menu.lastElementChild.lastElementChild){
                event.preventDefault();
                menu.firstElementChild.focus();
            }else if(menu.dataset.menuType==='r' && event.target==menu.lastElementChild.lastElementChild.lastElementChild){
                event.preventDefault();
                menu.firstElementChild.focus();
            }
        } else if(event.key==='Escape'){
            if(!this.#settingsMenu.classList.contains('hidden')){
                this.#closeMenuIfCase(this.#settingsButton);
                this.#settingsButton.focus();
            } else{
                this.#closeMenuIfCase(this.#ccButton);
                this.#ccButton.focus();
            }
        }else if(event.key==='ArrowDown'){
            if(menu.dataset.menuType==='l'){
                event.preventDefault();
                if(event.target===this.#smMain.lastElementChild){
                    this.#smMain.firstElementChild.focus();
                }else if(event.target===menu.lastElementChild.lastElementChild){
                    menu.lastElementChild.firstElementChild.focus();
                }else{
                    event.target.nextElementSibling.focus();
                }
            }
        }else if(event.key==='ArrowUp'){
            if(menu.dataset.menuType==='l'){
                event.preventDefault();
                if(event.target===this.#smMain.firstElementChild){
                    this.#smMain.lastElementChild.focus();
                }else if(event.target===menu.lastElementChild.firstElementChild){
                    menu.lastElementChild.lastElementChild.focus();
                }else{
                    event.target.previousElementSibling.focus();
                }
            }
        } 
    }

    connectedCallback(){
        this.#video.innerHTML=this.innerHTML;

        document.addEventListener('click',(event)=>{
            this.#closeMenuIfCase(event.target);
            this.#allControls.classList.add('hidden');
                
            if(this.#timer){
                clearTimeout(this.#timer);
            }
        });

        this.#fullscreenButton.addEventListener('click',()=>{
            this.#toggleFullscreen();
        });

        this.#playPauseButton.addEventListener('click',()=>{
            this.#playOrPause();
        });

        this.addEventListener('mousemove',()=>{
            if(this.#ccMenu.classList.contains('hidden') && this.#settingsMenu.classList.contains('hidden')){
                this.#allControls.classList.remove('hidden');

                if(this.#timer){
                    clearTimeout(this.#timer);
                }
                this.#timer=setTimeout(()=>{        
                    this.#allControls.classList.add('hidden');
                },3000);
            }
        });

        this.addEventListener('mouseleave',()=>{
            if(this.#ccMenu.classList.contains('hidden') && this.#settingsMenu.classList.contains('hidden')){
                this.#allControls.classList.add('hidden');

                if(this.#timer){
                    clearTimeout(this.#timer);
                }
            }
        });

        this.#video.addEventListener('loadedmetadata',()=>{
            this.#totalTime.innerHTML=` / ${this.#getFormatedTime(Math.floor(this.#video.duration))}`;
            
            if(this.#currentTime){
                this.#video.currentTime=this.#currentTime;
                this.#remainingTime.innerHTML=this.#getFormatedTime(Math.floor(this.#video.currentTime), this.#video.duration>3600);
            }else{
                this.#remainingTime.innerHTML=(this.#video.duration>3600?'0:00:00':'0:00');
                this.#progressInput.value=0;
            }

            this.#changedSource=false;

            this.#progressInput.setAttribute('max',this.#video.duration);
            this.#progressInput.disabled=false;
            this.#progressInput.previousElementSibling.max=this.#video.duration;
            this.#playPauseButton.disabled=false;
            this.#sources.querySelector(`:scope > button[src="${this.#video.currentSrc}"]`).classList.add('selected');

            this.#getById('error-card').classList.add('hidden');

            if(this.#shouldPlay){
                this.#playPauseButton.classList.add('pause');
                this.#video.play();
            }
        });

        this.#video.addEventListener('timeupdate',()=>{
            this.#remainingTime.innerHTML=this.#getFormatedTime(Math.floor(this.#video.currentTime), this.#video.duration>3600);
            this.#progressInput.value=this.#video.currentTime;
            this.#progressInput.previousElementSibling.value=this.#video.currentTime;
            if(!this.#changedSource){
                this.#currentTime=this.#video.currentTime;
            }
        });

        this.#video.addEventListener('ended',()=>{
            this.#playPauseButton.classList.remove('pause');
            this.#shouldPlay=false;
        });

        this.#video.addEventListener('keyup',(event)=>{
            event.stopPropagation();
            if(event.key==='m'){
                this.#video.muted=!this.#video.muted;
                this.#volumeButton.classList.toggle('muted');
            } else if(event.key==='f'){
                this.#toggleFullscreen();
            } else if(event.key==='c'){
               this.#ccButton.click();
            } else if(event.key==='s'){
               this.#settingsButton.click();
            } else if(event.key===' '){
                if(!this.#progressInput.disabled){
                    this.#playOrPause();
                }
            }
        });

        this.#video.addEventListener('keydown',(event)=>{
            if(event.key==='ArrowUp' && this.#volume<100){
                event.preventDefault();
                this.#volume++;
                this.#video.volume=this.#volume/100;
                this.#volumeInput.value=this.#volume;
                this.#volumeInput.previousElementSibling.value=this.#volumeInput.value;
            } else if(event.key==='ArrowDown' && this.#volume>0){
                event.preventDefault();
                this.#volume--;
                this.#video.volume=this.#volume/100;
                this.#volumeInput.value=this.#volume;
                this.#volumeInput.previousElementSibling.value=this.#volumeInput.value;
            } else if(event.key==='ArrowLeft'){
                event.preventDefault();
                if(!this.#progressInput.disabled){
                    this.#video.currentTime-=5;
                }
            } else if(event.key==='ArrowRight'){
                event.preventDefault();
                if(!this.#progressInput.disabled){
                    this.#video.currentTime+=5;
                }
            }
        });

        this.#allControls.addEventListener('click',(event)=>{
            event.stopPropagation();
            this.#closeMenuIfCase(event.target);
        });
        
        this.#subtitles.addEventListener('click',(event)=>{
            event.stopPropagation();
            this.#closeMenuIfCase(event.target);
        });

        let index=0;

        for(let child of this.#video.children){
            if(child.tagName==='TRACK'){
                child.track.mode='disabled'; 
                child.addEventListener('cuechange',()=>this.#cuechangeHandler(child));
                let lang=document.createElement('button');
                lang.innerHTML=child.getAttribute('label');
                lang.classList.add('lang');
                if(child.default){
                    this.#getById('off').classList.remove('selected');
                    child.track.mode='hidden';
                    lang.classList.add('selected');
                    this.#currentSubtitles=lang;
                }
                lang.index=index;
                this.#ccList.append(lang);
                index++;
            } else if(child.tagName==='SOURCE'){
                let source=document.createElement('button');
                source.innerHTML=child.getAttribute('label');
                source.setAttribute('src',child.src);
                this.#sources.append(source);
            }
        }

        this.#ccButton.addEventListener('click',(event)=>{
            event.stopPropagation();
            if(this.#ccMenu.classList.contains('hidden')){
                this.#closeMenuIfCase(this.#ccButton);
                this.#ccMenu.classList.remove('hidden');
                this.#ccList.firstElementChild.focus();
                if(this.#timer){
                    clearTimeout(this.#timer);
                }
            } else{
                this.#closeMenuIfCase(this.#ccButton);
            }
        });

        this.#ccList.addEventListener('click',(event)=>{
            if(event.target.classList.contains('lang')){
                if(this.#currentSubtitles===null){
                    this.#getById('off').classList.remove('selected');
                    this.#video.querySelectorAll(':scope > track')[event.target.index].track.mode='hidden';
                }else{
                    this.#video.querySelectorAll(':scope > track')[this.#currentSubtitles.index].track.mode='disabled';
                    this.#currentSubtitles.classList.remove('selected');
                    this.#video.querySelectorAll(':scope > track')[event.target.index].track.mode='hidden';
                }
                this.#currentSubtitles=event.target;
                event.target.classList.add('selected');
            }else if(event.target.id==='off'){
                if(this.#currentSubtitles!==null){
                    this.#video.querySelectorAll(':scope > track')[this.#currentSubtitles.index].track.mode='disabled';
                    this.#currentSubtitles.classList.remove('selected');
                    this.#currentSubtitles=null;
                    event.target.classList.add('selected');
                    this.#subtitles.classList.add('hidden');
                }
            }
        });

        this.#settingsButton.addEventListener('click',(event)=>{
            event.stopPropagation();
            if(this.#settingsMenu.classList.contains('hidden')){
                this.#closeMenuIfCase(this.#settingsButton);
                this.#settingsMenu.classList.remove('hidden');
                this.#settingsMenu.firstElementChild.firstElementChild.focus();
                if(this.#timer){
                    clearTimeout(this.#timer);
                }
            } else{
                this.#closeMenuIfCase(this.#settingsButton);
            }
        });

        this.#getById('sources-button').addEventListener('click',()=>{
            this.#smMain.classList.add('hidden');
            this.#getById('sources-menu').classList.remove('hidden');
            this.#getById('sources-menu').lastElementChild.firstElementChild.focus();
        });

        this.#sources.addEventListener('click',(event)=>{
            if(event.target.tagName==='BUTTON' && event.target!==this.#sources.querySelector('.selected')){
                this.#sources.querySelector('.selected').classList.remove('selected');
                this.#changedSource=true;
                this.#video.src=event.target.getAttribute('src');
                event.target.classList.add('selected');
            }
        });

        this.#getById('playback-speed-button').addEventListener('click',()=>{
            this.#smMain.classList.add('hidden');
            this.#getById('playback-speed-menu').classList.remove('hidden');
            this.#getById('playback-speed-menu').lastElementChild.lastElementChild.lastElementChild.focus();
        });

        this.#playbackSpeedInput.addEventListener('input',()=>{
            this.#currentPlaybackSpeed=this.#playbackSpeedInput.value;
            this.#playbackSpeedInput.previousElementSibling.value=this.#playbackSpeedInput.value-25;
            this.#getById('current-speed').innerHTML=this.#currentPlaybackSpeed/100+'x';
            this.#video.playbackRate=this.#currentPlaybackSpeed/100;
        });

        this.#getById('cc-options').addEventListener('click',()=>{
            this.#getById('ccm-main').classList.add('hidden');
            this.#getById('cc-options-menu').classList.remove('hidden');
            this.#getById('cc-options-menu').firstElementChild.lastElementChild.firstElementChild.focus();
        });

        const backButtons=this.#shadow.querySelectorAll('.back-button');
        backButtons.forEach((bb)=>{
            bb.addEventListener('click',()=>{
                if(bb.id==='back-cc'){
                    bb.parentElement.parentElement.classList.add('hidden');
                    bb.parentElement.parentElement.parentElement.firstElementChild.classList.remove('hidden');
                    bb.parentElement.parentElement.parentElement.firstElementChild.lastElementChild.firstElementChild.focus();
                }else{
                    bb.parentElement.classList.add('hidden');
                    bb.parentElement.parentElement.firstElementChild.classList.remove('hidden');
                    if(bb.parentElement.parentElement.firstElementChild===this.#settingsMenu.firstElementChild){
                        this.#settingsMenu.firstElementChild.firstElementChild.focus();
                    } else{
                        bb.parentElement.parentElement.firstElementChild.lastElementChild.firstElementChild.focus();
                    }
                }
            });
        });

        this.#getById('cc-option-list').addEventListener('click',(event)=>{
            if(event.target.id==='reset-options'){
                this.#fontFamilyList.querySelector('.selected').classList.remove('selected');
                this.#fontFamilyList.firstElementChild.classList.add('selected');
                this.style.removeProperty('--font-family');

                this.#getById('current-font-size').innerHTML='100%';
                this.#fontSizeInput.value=this.#fontSizeInput.defaultValue;
                this.#fontSizeInput.previousElementSibling.value=this.#fontSizeInput.value-75;
                this.style.removeProperty('--font-size');

                this.#fontColorList.querySelector('.selected').classList.remove('selected');
                this.#fontColorList.firstElementChild.classList.add('selected');
                this.style.removeProperty('--color');

                this.#getById('current-font-opacity').innerHTML='100%';
                this.#fontOpacityInput.value=this.#fontOpacityInput.defaultValue;
                this.#fontOpacityInput.previousElementSibling.value=this.#fontOpacityInput.value-25;
                this.style.removeProperty('--font-opacity');

                this.#fontWeightList.querySelector('.selected').classList.remove('selected');
                this.#fontWeightList.firstElementChild.classList.add('selected');
                this.style.removeProperty('--font-weight');

                this.#getById('current-background-opacity').innerHTML='50%';
                this.#backgroundOpacityInput.value=this.#backgroundOpacityInput.defaultValue;
                this.#backgroundOpacityInput.previousElementSibling.value=this.#backgroundOpacityInput.value;
                this.style.removeProperty('--background-opacity');

                this.#getById('current-position').innerHTML='20px';
                this.#subtitlesPositionInput.value=this.#subtitlesPositionInput.defaultValue;
                this.#subtitlesPositionInput.previousElementSibling.value=this.#subtitlesPositionInput.value;
                this.style.removeProperty('--position');
            } else if(event.target.tagName==='BUTTON'){
                event.target.parentElement.parentElement.classList.add('hidden');
                this.#getById(event.target.dataset.menu).classList.remove('hidden');
                if(this.#getById(event.target.dataset.menu).dataset.menuType==='l'){
                    this.#getById(event.target.dataset.menu).lastElementChild.firstElementChild.focus();
                }else{
                    this.#getById(event.target.dataset.menu).lastElementChild.lastElementChild.lastElementChild.focus();
                }
            }
        });

        this.#fontFamilyList.addEventListener('click',(event)=>{
            if(event.target.tagName==='BUTTON' && event.target!==this.#fontFamilyList.querySelector('.selected')){
                this.#fontFamilyList.querySelector('.selected').classList.remove('selected');
                this.style.setProperty('--font-family',event.target.dataset.font);
                event.target.classList.add('selected');
            }
        });

        this.#fontSizeInput.addEventListener('input',()=>{
            this.#getById('current-font-size').innerHTML=this.#fontSizeInput.value+'%';
            this.#fontSizeInput.previousElementSibling.value=this.#fontSizeInput.value-75;
            this.style.setProperty('--font-size',this.#fontSizeInput.value/100+'em');
        });

        this.#fontColorList.addEventListener('click',(event)=>{
            if(event.target.tagName==='BUTTON' && event.target!==this.#fontColorList.querySelector('.selected')){
                this.#fontColorList.querySelector('.selected').classList.remove('selected');
                this.style.setProperty('--color',event.target.dataset.color);
                event.target.classList.add('selected');
            }
        });

        this.#fontOpacityInput.addEventListener('input',()=>{
            this.#getById('current-font-opacity').innerHTML=this.#fontOpacityInput.value+'%';
            this.#fontOpacityInput.previousElementSibling.value=this.#fontOpacityInput.value-25;
            this.style.setProperty('--font-opacity',this.#fontOpacityInput.value+'%');
        });

        this.#fontWeightList.addEventListener('click',(event)=>{
            if(event.target.tagName==='BUTTON' && event.target!==this.#fontWeightList.querySelector('.selected')){
                this.#fontWeightList.querySelector('.selected').classList.remove('selected');
                this.style.setProperty('--font-weight',event.target.dataset.weight);
                event.target.classList.add('selected');
            }
        });

        this.#backgroundOpacityInput.addEventListener('input',()=>{
            this.#getById('current-background-opacity').innerHTML=this.#backgroundOpacityInput.value+'%';
            this.#backgroundOpacityInput.previousElementSibling.value=this.#backgroundOpacityInput.value;
            this.style.setProperty('--background-opacity',this.#backgroundOpacityInput.value+'%');
        });

        this.#subtitlesPositionInput.addEventListener('input',()=>{
            this.#getById('current-position').innerHTML=this.#subtitlesPositionInput.value+'px';
            this.#subtitlesPositionInput.previousElementSibling.value=this.#subtitlesPositionInput.value;
            this.style.setProperty('--position',this.#subtitlesPositionInput.value+'px');
        });

        this.#progressInput.addEventListener('input',()=>{
            this.#video.currentTime=this.#progressInput.value;
            this.#progressInput.previousElementSibling.value=this.#video.currentTime;
        });

        this.#volumeInput.addEventListener('input',()=>{
            this.#volume=this.#volumeInput.value;
            this.#volumeInput.previousElementSibling.value=this.#volumeInput.value;
            this.#video.volume=this.#volume/100;
        });

        this.#volumeInput.addEventListener('click',(event)=>{
            event.stopPropagation();
            this.#allControls.dispatchEvent(new Event('click'));
        });

        this.#volumeButton.addEventListener('click',()=>{
            this.#video.muted=!this.#video.muted;
            this.#volumeButton.classList.toggle('muted');
        });

        const allSources = this.#video.querySelectorAll(':scope > source');
        allSources[allSources.length-1].addEventListener('error',()=>{
            if(this.#video.networkState===3){
                this.#sources.querySelector(`:scope > button[src="${this.#video.currentSrc}"]`).classList.add('selected');
                this.#video.dispatchEvent(new Event('error'));
            }
        });

        this.#video.addEventListener('error',()=>{
            this.#getById('error-card').classList.remove('hidden');
            this.#totalTime.innerHTML=' / -';
            this.#remainingTime.innerHTML='-';
            this.#progressInput.value=0;
            this.#progressInput.disabled=true;
            this.#progressInput.previousElementSibling.value=0;
            this.#playPauseButton.disabled=true;
            this.#subtitles.innerHTML='';
            this.#subtitles.classList.add('hidden');
            this.#playPauseButton.classList.remove('pause');
        });

        this.addEventListener('fullscreenchange',()=>{
            this.#fullscreenButton.classList.toggle('exit-fullscreen');
        });

        this.addEventListener('click',(event)=>{
            event.stopPropagation();
            this.#closeMenuIfCase(event.target);
            if(!this.#progressInput.disabled){
                this.#playOrPause();
            }
        });

        this.#settingsMenu.addEventListener('keydown',(event)=>{
            this.#menuNavigationHandler(event);  
        });

        this.#ccMenu.addEventListener('keydown',(event)=>{
            this.#menuNavigationHandler(event); 
        });
    }
}

customElements.define('video-player', VideoPlayer);