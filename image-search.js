import{r as e}from"./assets/rolldown-runtime-Cq0jCQ29.js";import"./assets/styles-CYgTBcE3.js";import{n as t,r as n,t as r}from"./assets/vendor-FIfMRpw0.js";var i=e(n(),1),a=`55357047-4891ef3ad8f154bc0fd9bf3a9`,o=document.querySelector(`.input`),s=document.querySelector(`.btn`),c=document.querySelector(`.gallery`),l=document.querySelector(`.loader`),u=document.querySelector(`.load-more`);o.focus(),l.style.display=`none`,u.style.display=`none`;var d,f,p=1,m=40,h=0;s.addEventListener(`click`,e=>{if(e.preventDefault(),d=o.value.trim().replace(` `,`+`),p=1,c.innerHTML=``,l.style.display=`block`,u.style.display=`none`,d===``){l.style.display=`none`,i.default.error({message:`Sorry, there are no images matching your search query. Please try again!`,position:`topRight`});return}g(p).then(e=>{if(e.totalHits===0)return l.style.display=`none`,i.default.error({message:`Sorry, there are no images matching your search query. Please try again!`,position:`topRight`});h=Math.ceil(e.totalHits/m),_(e),u.style.display=`block`,p>=h&&(u.style.display=`none`),l.style.display=`none`}).catch(e=>{l.style.display=`none`,console.log(e)})}),u.addEventListener(`click`,()=>{p+=1,l.style.display=`block`,u.style.display=`none`,g(p).then(e=>{l.style.display=`none`,u.style.display=`block`,_(e),p>=h&&(u.style.display=`none`,i.default.info({message:`We're sorry, but you've reached the end of search results`,position:`topRight`}));let{height:t}=c.firstElementChild.getBoundingClientRect();window.scrollBy({top:t*2,behavior:`smooth`})}).catch(e=>{console.log(e)})});async function g(e){try{return(await r.get(`https://pixabay.com/api/?key=${a}&q=${d}&image_type=photo&per_page=${m}&page=${e}`)).data}catch(e){console.log(e)}}async function _(e){let n=await e.hits.map(({webformatURL:e,largeImageURL:t,tags:n,likes:r,views:i,comments:a,downloads:o})=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${t}">
          <img
          class="gallery-image"
          src="${e}"
          alt="${n}" />
        </a>
        <div class="features">
          <ul>
            <li class="feature-header">Likes</li>
            <li class="feature-text">${r}</li>
          </ul>
          <ul>
            <li class="feature-header">Views</li>
            <li class="feature-text">${i}</li>
          </ul>
          <ul>
            <li class="feature-header">Comments</li>
            <li class="feature-text">${a}</li>
          </ul>
          <ul>
            <li class="feature-header">Downloads</li>
            <li class="feature-text">${o}</li>
          </ul>
        </div>
      </li>`).join(``);c.insertAdjacentHTML(`beforeend`,n),f&&f.destroy(),f=new t(`.gallery a`,{captionsData:`alt`,captionDelay:250})}
//# sourceMappingURL=image-search.js.map