import * as React from 'react';


export default  function TableMDP(props){
    const data = [
        { id: 1, content: 'Critères', bg: 'bg-orange-500' },
        { id: 2, content: 'Politique OCI', bg: 'bg-orange-500' },
        { id: 3, content: 'Politique plateforme', bg: 'bg-orange-500' },
        { id: 4, content: 'Check', bg: 'bg-orange-500' },
        //length
        { id: 5, content: 'Length', bg: '' },
        { id: 6, content: props.data.longueur_mdp[0], bg: '' },
        { id: 7, content: props.data.longueur_mdp[1], bg: '' },
        { id: 8, content: props.data.longueur_mdp[2]? 'OK':'KO', bg1:'' ,bg2: props.data.longueur_mdp[2]? 'bg-green-500':'bg-pink-500' },
        //complexity
        { id: 9, content: 'Complexity', bg: '' },
        { id: 10, content: props.data.complexite[0], bg: '' },
        { id: 11, content: props.data.complexite[1], bg: '' },
        { id: 12, content: props.data.complexite[2]? 'OK':'KO', bg1:'' ,bg2:props.data.complexite[2]? 'bg-green-500':'bg-pink-500' },
        //lifetime
        { id: 13, content:'Lifetime', bg: '' },
        { id: 14, content: props.data.lifetime[0], bg: '' },
        { id: 15, content: props.data.lifetime[1], bg: '' },
        { id: 16, content: props.data.lifetime[2]? 'OK':'KO', bg1:'' ,bg2: props.data.lifetime[2]? 'bg-green-500':'bg-pink-500' },
        // tentative
        { id: 17, content: 'Nb tentative', bg: '' },
        { id: 18, content: props.data.nb_tentative[0], bg: '' },
        { id: 19, content: props.data.nb_tentative[1], bg: '' },
        { id: 20, content: props.data.nb_tentative[2]? 'OK':'KO', bg1:'' ,bg2: props.data.nb_tentative[2]? 'bg-green-500':'bg-pink-500' },
        // Historique
        { id: 21, content: 'Historique', bg: '' },
        { id: 22, content: props.data.historique_mdp[0], bg: '' },
        { id: 23, content: props.data.historique_mdp[1], bg: '' },
        { id: 24, content: props.data.historique_mdp[2]? 'OK':'KO', bg1:'' ,bg2: props.data.historique_mdp[2]? 'bg-green-500':'bg-pink-500' },
        // expiration
        { id: 25, content: 'Expirable', bg: '' },
        { id: 26, content: props.data.expiration_mdp[0]? 'OUI':'NON', bg: '' },
        { id: 27, content: props.data.expiration_mdp[1], bg: '' },
        { id: 28, content: props.data.expiration_mdp[2]? 'OK':'KO', bg1:'' ,bg2:  props.data.expiration_mdp[2]? 'bg-green-500':'bg-pink-500' },

        // ...
      ];

    function createData(name, calories, fat, carbs, protein) {
        return { name, calories, fat, carbs, protein };
      }
    const rows=[]
    
   return(
       <div className="inline-block mx-auto">
      <div className="grid grid-cols-4 ">
        {data.map((content, index) => (
          <div key={index} className={`flex  flex-row p-1  justify-center items-center  ${content.bg}`} >
            {/* <div className="font-bold">{content[0]}</div> */}
            <div className={`p-1 ${content?.bg2}`}>{content.content}</div>
            
          </div>
        ))}
      </div>
    </div>

);

}