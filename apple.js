/* Clider-slider  */
/* Container hides anything that spills off the screen */
.slider-container {
  overflow: hidden;
  width: 100%;
  background: #f3f5fa; /* Match your light gray background */
}
/* The track holds all 12 logos in a massive horizontal line */
.logo-track {
  display: flex;
  align-items: center;
  /* Width must be wide enough to hold all 12 logos. 
     If each slide is 200px wide, total width is 2400px */
  width: calc(212px * 12); 
  
  /* The Animation: 'scroll' keyframes, 20 seconds, continuous straight line, infinite loop */
  animation: scroll 20s linear infinite;
}
/* PAUSE ON HOVER FEATURE */
.logo-track:hover {
  animation-play-state: paused;
}
/* Individual slide styling */
.slide {
  width: 150px; /* Fixed width for each logo box */
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 30px;
}
/* Logo image styling */
.slide img {
  max-width: 30%;
  height: auto;
  filter: grayscale(100%); /* Keeps the Arsha template grey look */
  transition: all 0.3s ease;
}

.slide img:hover {
  filter: none; /* Full color when hovered */
  transform: scale(1.1);
}

/* The actual movement logic */
@keyframes scroll {
  0% {
    transform: translateX(0);
  }
  100% {
    /* Move left by exactly half the track width (the width of the first 6 logos) */
    transform: translateX(calc(-200px * 6));
  }
}






 
    </style>
</head>
<body>

    <div class="logo-slider">
        <div class="logo-slide-track">
            
            <div class="slide"><div class="demo-logo wmt">Walmart</div></div>
            <div class="slide"><div class="demo-logo sgn">Signify</div></div>
            <div class="slide"><div class="demo-logo ttm">TomTom</div></div>
            <div class="slide"><div class="demo-logo vtr">Viatris</div></div>
            <div class="slide"><div class="demo-logo zts">Zoetis</div></div>
            <div class="slide"><div class="demo-logo alt">Alitalia</div></div>
            
            <div class="slide"><div class="demo-logo wmt">Walmart</div></div>
            <div class="slide"><div class="demo-logo sgn">Signify</div></div>
            <div class="slide"><div class="demo-logo ttm">TomTom</div></div>
            <div class="slide"><div class="demo-logo vtr">Viatris</div></div>
            <div class="slide"><div class="demo-logo zts">Zoetis</div></div>
            <div class="slide"><div class="demo-logo alt">Alitalia</div></div>

        </div>
    </div>