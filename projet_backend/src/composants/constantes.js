import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faBed, faCircleCheck, faClockRotateLeft, faDoorOpen, faFile, faFileUpload, faFont, faKey, faLock, faMagnifyingGlassChart, faPenNib, faPersonCircleQuestion, faPizzaSlice, faSliders, faSpinner, faToggleOff, faToggleOn, faUserGroup, faUserPlus, faUserXmark, faUsers } from '@fortawesome/free-solid-svg-icons';
import { createTheme } from "@mui/material";

export  const ITEMS=[
    {
      title: "Charger extraction",
      itemId: "/upload",
      // Optional
      elemBefore: () => <FontAwesomeIcon icon={faFileUpload} style={{color: "#ffffff",}} />,
      // elemBefore: () => <Icon name="coffee" className="text-white" />
      iconname: 'file-upload'
    },
    {
      title: "Contrôles",
      itemId: "/controles",
      elemBefore: () => <FontAwesomeIcon icon={faMagnifyingGlassChart} style={{color: "#ffffff",}} />,
      subNav: [
        {
          title: "Ctrl 1 Création",
          itemId: "/controles/creation",
          // Optional
          iconname: 'user-plus',
          elemBefore: () => <FontAwesomeIcon icon={faUserPlus} style={{color: "#ffffff",}} />
        },
        {
          title: "Ctrl 2 Modification",
          itemId: "/controles/modification",
          iconname: 'pen-nib',
          elemBefore: () => <FontAwesomeIcon icon={faPenNib} style={{color: "#ffffff",}} />
        },
        {
          title: "Ctrl 3 Départs",
          itemId: "/controles/departs",
          iconname: 'door-open',
          elemBefore: () => <FontAwesomeIcon icon={faDoorOpen} style={{color: "#ffffff",}} />
        },
        {
          title: "Ctrl 5 Mot de passe",
          itemId: "/controles/mdp",
          iconname: 'key',
          elemBefore: () => <FontAwesomeIcon icon={faKey} style={{color: "#ffffff",}} />
        },
        {
          title: "Ctrl 6 Dupliqués",
          itemId: "/controles/dupliques",
          iconname: 'user-group',
          elemBefore: () => <FontAwesomeIcon icon={faUserGroup} style={{color: "#ffffff",}} />
        },
        {
          title: "Ctrl 7 Dormants",
          itemId: "/controles/dormants",
          iconname: 'bed',
          elemBefore: () => <FontAwesomeIcon icon={faBed} style={{color: "#ffffff",}} />
        },
        {
          title: "Ctrl 8 Création-Désactivation",
          itemId: "/controles/cree_desac",
          iconname: 'toggle-off',
          elemBefore: () => <FontAwesomeIcon icon={faToggleOff} style={{color: "#ffffff",}} />
        },
        {
          title: "Ctrl 10 Nomenclatures",
          itemId: "/controles/nomenclatures",
          iconname: 'font',
          elemBefore: () => <FontAwesomeIcon icon={faFont} style={{color: "#ffffff",}} />
        },
        {
          title: "Ctrl 11 Orphelins",
          itemId: "/controles/orphelins",
          iconname: 'person-circle-question',
          elemBefore: () => <FontAwesomeIcon icon={faPersonCircleQuestion} style={{color: "#ffffff",}} />
        },
        {
          title: "Ctrl 12 Inactifs",
          itemId: "/controles/inactifs",
          iconname: 'user-xmark',
          elemBefore: () => <FontAwesomeIcon icon={faUserXmark} style={{color: "#ffffff",}} />
        },
        {
          title: "Ctrl 13 Désactivation-Réactivation",
          itemId: "/controles/desac_reac",
          iconname: 'toggle-on',
          elemBefore: () => <FontAwesomeIcon icon={faToggleOn} style={{color: "#ffffff",}} />
        },
      ]
    },
    {
      title: "Validation",
      itemId: "/validation",
      iconname: 'circle-check',
      elemBefore: () => <FontAwesomeIcon icon={faCircleCheck} style={{color: "#ffffff",}} />
    },
    {
      title: "Historiques",
      itemId: "/historiques",
      iconname: 'clock-rotate-left',
      elemBefore: () => <FontAwesomeIcon icon={faClockRotateLeft} style={{color: "#ffffff",}} />
    },
    {
      title: "Configuration",
      itemId: "/configuration",
      iconname: 'sliders',
      elemBefore:()=> <FontAwesomeIcon icon={faSliders} style={{color: "#ffffff",}} />,
      subNav: [
        {
          title: "Gestion des administrateurs",
          itemId: "/configuration/admins",
          iconname: 'users',
          // Optional
          elemBefore: () => <FontAwesomeIcon icon={faUsers} style={{color: "#ffffff",}} />
        },
        {
          title: "Gestion des utilisateurs",
          itemId: "/configuration/users",
          iconname: 'users',
          // Optional
          elemBefore: () => <FontAwesomeIcon icon={faUsers} style={{color: "#ffffff",}} />
        },
        {
          title: "Gestion de stratégie d'échantillonnage",
          itemId: "/configuration/echantillonnage",
          // Optional
          iconname: 'pizza-slice',
          elemBefore: () => <FontAwesomeIcon icon={faPizzaSlice} style={{color: "#ffffff",}} />
        },
        {
          title: "Gestion de stratégie de mot de passe",
          itemId: "/configuration/mdp",
          iconname: 'lock',
          // Optional
          elemBefore: () => <FontAwesomeIcon icon={faLock} style={{color: "#ffffff",}} />
        },
      ]
    }
  ]

  export const theme = createTheme({
    palette: {
      primary: {
        // Purple and green play nicely together.
        main: '#FF7900',
        contrastText: '#fff',
      },
      secondary: {
        // This is green.A700 as hex.
        main: '#000',
        contrastText: '#fff',
      },
      
      
    },
  });
  export const { horizontal, vertical } = { vertical: 'bottom', horizontal: 'right', }