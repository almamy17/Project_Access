/* eslint-disable react/display-name, jsx-a11y/click-events-have-key-events */
import { Navigation } from "react-minimal-side-navigation";
import { useNavigate, useLocation,Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faBed, faClockRotateLeft, faDoorOpen, faFile, faFileUpload, faKey, faLock, faMagnifyingGlassChart, faPenNib, faPizzaSlice, faSliders, faSpinner, faToggleOff, faToggleOn, faUserGroup, faUserPlus, faUserXmark, faUsers } from '@fortawesome/free-solid-svg-icons';
import React, { useState } from "react";

import "react-minimal-side-navigation/lib/ReactMinimalSideNavigation.css";
import { ITEMS } from "./constantes";
export const NavSidebar = ( props) => {
 
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const getItemDetails = (itemId, ITEMS) => {
    for (let item of ITEMS) {
     
      if (item.itemId === itemId) {
        return {title:item.title,iconname:item.iconname};
      }
      if (item.subNav) {
        const subNavDetails = getItemDetails(itemId, item.subNav);
        if (subNavDetails) {
          return subNavDetails;
        }
      }
    }
    return '';
  };
  function contientMotif(chaine, motifs) {
    for (const motif of motifs) {
      if (chaine.includes(motif)) {
        return true; // La chaîne contient au moins un motif de la liste
      }
    }
    return false; // La chaîne ne contient aucun des motifs de la liste
  }
  function filterObjectsByPattern(objects, patterns) {
    return Object.values(objects).filter((obj) => {
      // Vérifier si l'objet correspond à l'un des motifs ou s'il est une exception
      const isMatched = patterns.some((pattern) => {
        if (pattern.startsWith('!')) {
          // Si le motif commence par '!', c'est une exception
          const exceptionPattern = pattern.slice(1);
          return obj.itemID === exceptionPattern;
        } else {
          // Sinon, c'est un motif normal
          return obj.itemID === pattern;
        }
      });
  
      // Retourner true pour inclure l'objet dans les résultats filtrés
      // s'il correspond à l'un des motifs ou s'il n'est pas une exception
      return isMatched;
    });
  }
  const filteredITEMS = ITEMS.filter((item) => {
    // Remplacez la condition ci-dessous par la logique appropriée pour afficher les éléments en fonction du rôle de l'utilisateur
    if (props.userInfo?.role === 'admin' && props.userInfo.auth_id==37){
      return true
    }
    if (props.userInfo?.role === 'admin' && props.userInfo.auth_id!=37 ) {
            if(item.subNav) item.subNav=item.subNav.filter((objet) => objet.itemId !== '/configuration/admins');
            return contientMotif(item.itemId,['/configuration','/historiques'])

      // return contientMotif(item.itemId,['/configuration','/historiques'])==true  
      
    } else if (props.userInfo?.role === 'responsable') {
      return contientMotif(item.itemId,['/validation','/historiques']);
    } else if (props.userInfo?.role === 'controleur') {
      return contientMotif(item.itemId,['/controles','/historiques','/upload']);
    }

    return false; // Masquer tous les autres éléments pour les autres rôles
  });
  
 
  
    const handleItemClick = (itemId) => {
    const details = getItemDetails(itemId, ITEMS);
    return details;
  };



  return (
    <React.Fragment>
      {/* Sidebar Overlay */}
      <div
        onClick={() => setIsSidebarOpen(false)}
        className={`fixed  inset-0 z-20 block transition-opacity bg-black  opacity-50 lg:hidden ${
          isSidebarOpen ? "block" : "hidden"
        }`}
      />
      
      {/* <div className="absolute text-red-500 right-0">
        <a href="https://github.com/abhijithvijayan/react-minimal-side-navigation">
          View on GitHub
        </a>
      </div> */}
 
      <div className={`${isSidebarOpen===true ? "hidden" : "block"}`} >
        <button
          className="btn-menu"
          onClick={()=> setIsSidebarOpen(true)}
          type="button"
        >
          {/* <Icon name="burger" className="w-6 h-6 text-orange-500" /> */}
          <FontAwesomeIcon className="w-8 h-8 ml-4 mt-4 mr-2" icon={faBars} size="xl" style={{color: "#FF7900",}} />
        </button>
      </div> 

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 overflow-y-auto transition duration-300 ease-out transform translate-x-0 bg-black border-r-2 md:translate-x-0 lg:static md:inset-0 ${
          isSidebarOpen ? "ease-out translate-x-0" : "ease-in -translate-x-full"
        }`}
      >
        <div className="flex items-center justify-center mt-3 mb-5 text-center py-2">
          <h2 className="mx-2 text-3xl font-semibold text-orange-500">
            <Link to='/welcome'>AccessCheck</Link>
          </h2>
        </div>

        {/* https://github.com/abhijithvijayan/react-minimal-side-navigation */}
        <Navigation 
          activeItemId={location.pathname}
          onSelect={({ itemId }) => {
            if (!["/controles","/configuration"].includes(itemId)){
              navigate(itemId,{ state: {'title':handleItemClick(itemId).title,'iconname':handleItemClick(itemId).iconname}});
              
            } 
          }}
          items={filteredITEMS}
          // items={ITEMS}
        />

        {/* <div className="absolute  bottom-0 w-full my-8">
          <FontAwesomeIcon  icon="check-square"/>
          <Navigation  
            activeItemId={location.pathname}
            items={[
              {
                title: "Settings",
                itemId: "/settings",
                elemBefore: () => <Icon name="activity" className="text-white" />
              }
            ]}
            onSelect={({ itemId }) => {
              navigate(itemId);
            }}
          />
        </div> */}
      </div>
    </React.Fragment>
  );
};
