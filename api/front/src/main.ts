//document.querySelector<HTMLDivElement>('#app')!.innerHTML="<ul> aller au marcher</ul>";
const liste=document.querySelector<HTMLButtonElement>('#ls');
liste?.addEventListener("click",async ()=>{
    const response =await fetch(
            "http://localhost:8080/tasks",
            {
                method:"GET"
            }

    );
    if(response.ok)
    {
        const data =await response.json();
        console.log(data);
        console.log(data.length);
        if(data.length===0){
                    document.querySelector<HTMLDivElement>('#app')!.innerHTML=`<ul>aucune tache trouvee</ul>`;
            }  
            else{
                    for(let a of data){
                    document.querySelector<HTMLDivElement>('#app')!.innerHTML+=`<ul>${a.id}  ${a.content} ${a.done}</ul>`;
                    }
                }
    }

})
const ajout=document.querySelector<HTMLButtonElement>('#ajout');
ajout!.addEventListener("click",async ()=>{
    const text_zone=document.querySelector<HTMLInputElement>('#insert_tache');
    const tache_a_ajoute=text_zone?.value;
    const requete_ajout= await fetch(
        "http://localhost:8080/tasks",
        {
            method: "POST",
            headers: {"content-type":"application/json"},
            body: JSON.stringify({ content: `${tache_a_ajoute}` })

        }
    );

    if(requete_ajout.ok){

        const data=await requete_ajout.json;
        console.log(data);
    }

});

const modificateur=document.querySelector<HTMLButtonElement>('#md');
modificateur?.addEventListener("click",async ()=>{

    const tache=document.querySelector<HTMLInputElement>('#modif_text');
    const id_tache=tache?.value;
    console.log(tache);
    console.log(id_tache);

    const requete_modif=await fetch(
        `http://localhost:8080/tasks/${id_tache}`,
        {
            method:"PUT",
            headers:{"content-type":"application/json"},
            body:JSON.stringify({content:"tache modifiee texte par defaut",
                done:1
            })
        }
    )

    if(requete_modif.ok){
        console.log("modifiaction prise en compte");
    }


})



