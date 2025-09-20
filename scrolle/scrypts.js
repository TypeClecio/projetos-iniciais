let jornada = [];
let erro = [];
let trilha = 0;
let salvado = [];

window.onload = () => {


  const links = () => {
    
    for (let vi = 0; vi < 5; vi++) {

      const categoria = parseInt(Math.random() * 10) + 1;
      const posicao = parseInt(Math.random() * 999) + categoria * 1000;

      document.querySelector("#telao").innerHTML = 
      `
        <h1>VIDEO • ${ posicao }</h1>
        <video controls autoplay loop>
          <source id='video' src='https://ahsmall.tik.porn/small/large/${ categoria }/${ posicao }_av1.mp4?ver=3' />
        </video>
      `;
     
      jornada.push(video.src);

      video.onerror = () => {
        //console.log(video.src);
        jornada.splice(jornada.indexOf(video.src), 1);
      }
      
    };
    
  };

  const salvos = () => {

    if (JSON.parse(localStorage.getItem('salvado')) !== null) {

      salvado = JSON.parse(localStorage.getItem('salvado'));
      salvado.map((x, y) => {
        listaSalvos.innerHTML +=
        `
          <button id='e${ salvado[y].split('/')[6].split('_')[0] }'>
            <i class="fa-solid fa-play"></i>
            ${ salvado[y].split('/')[6].split('_')[0] }
          </button>
        `;

        console.log(y)
        document.querySelectorAll('#listaSalvos button')[y].onclick = () => {
          salvar.classList.add('salvado');

          document.querySelector("#telao").innerHTML = 
          `
            <h1>VIDEO • ${ salvado[y].split('/')[6].split('_')[0] }</h1>
            <video controls autoplay loop>
            <source id='video' src='${ salvado[y] }' />
            </video>
          `;
        };
      });

    }
    console.log(salvado);

  }
  
  tras.onclick = () => {

    if (trilha > 0) {

      trilha--;
      play();

    }

  }

  frente.onclick = () => {

    if (trilha == (jornada.length - 1)) {

      links();
      
    }
    
    trilha++;
    play();

  }

  const play = () => {

    var conferido = false;
    const adc = trilha + 1;
    assistido.innerText = adc;
    
    document.querySelector("#telao").innerHTML = 
    `
      <h1>VIDEO • ${ jornada[trilha].split('/')[6].split('_')[0] }</h1>
      <video controls autoplay loop>
        <source id='video' src='${ jornada[trilha] }' />
      </video>
    `;

    for (const valor of salvado) {
      if (video.src === valor) {
        conferido = true;
      }
    }

    if (conferido) {
      salvar.classList.add('salvado');
    } else {
      salvar.classList.remove('salvado');
    };

    
  video.onended = () => {
    play();
    console.log("Frente")
  }


  }

  salvar.onclick = () => {

    var conferido = true;
    salvar.classList.toggle('salvado');

    salvado.map((valor, indice) => {
      if (valor === video.src) {
        conferido = false;
      }
    });

    if (conferido) {

      salvado.push(video.src);
      listaSalvos.innerHTML +=
      `
        <button id='e${ jornada[trilha].split('/')[6].split('_')[0] }'>
          <i class="fa-solid fa-play"></i>
          ${ jornada[trilha].split('/')[6].split('_')[0] }
        </button>
      `;

    } else {
      
      salvado.splice(salvado.indexOf(video.src), 1);
      document.querySelector(`#e${ video.src.split('/')[6].split('_')[0] }`).remove();
    
    }
    
    salvado.map((x, y) => {
        document.querySelectorAll('#listaSalvos button')[y].onclick = () => {
        
        document.querySelector("#telao").innerHTML = 
        `
          <h1>VIDEO • ${ salvado[y].split('/')[6].split('_')[0] }</h1>
          <video controls autoplay loop>
          <source id='video' src='${ salvado[y] }' />
          </video>
        `;
      };
    });

    localStorage.setItem('salvado', JSON.stringify(salvado));

  };

  links();
  salvos();
  play();

};