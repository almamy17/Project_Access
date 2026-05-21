import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Login from '../forms/Login'
import ForgotPassword from '../forms/ForgotPassword'
import ResetPassword from '../forms/ResetPassword'
import ChangePassword from '../forms/ChangePassword'
import Welcome from './welcome';
import Controles from './controles';

import LogoutButton from '../composants/LogoutButton';
import Creation from './ctrl_creation';
import Modification from './ctrl_modification';
import Departs from './ctrl_departs';
import MDP from './ctrl_mdp';
import Dupliques from './ctrl_dupliques';
import Dormants from './ctrl_dormants';
import CreeDesac from './ctrl_cree_desac';
import Inactifs from './ctrl_inactifs';
import DesacReac from './ctrl_desac_reac';
import SalleAttente from './validation';
import Historiques from './historiques';
import Configuration from './configuration';
import GestionUsers from './gest_users';
import GestionEchan from './gest_echan';
import GestionMdp from './gest_mdp';
import Upload from './upload';
import Validation from './validation';
import ValidationDetails from './ValidationDetails';
import HistoriquesDetails from './historiquesDetails';
import TableGridHistorique from '../composants/Tables/TableHistoriques';
import { loginSuccess, logout } from '../redux/actions/user.action';
import { connect } from 'react-redux';
import PrivateRoute from '../composants/PrivateRoute';
import GestionAdmins from './gest_admins';
import Nomenclatures from './ctrl_nomenclature';
import Orphelins from './ctrl_orphelins';

export  function Routier({ user, loginUser, logoutUser }){
      const useAuthAdminR=()=>{
        return user && (user.role==='admin'  && user.auth_id==37)
      }
      const ProtectedRoutesAdminR=()=>{
        const isAuth=useAuthAdminR();
        return isAuth ? <Outlet/> : <Login/>
      }
      const useAuthAdmin=()=>{
        return user && (user.role==='admin'  || user.auth_id==37)
      }
      const ProtectedRoutesAdmin=()=>{
        const isAuth=useAuthAdmin();
        return isAuth ? <Outlet/> : <Login/>
      }
      const useAuthRespo=()=>{
        return user && (user.role==='responsable'  || user.auth_id==37)
      }
      const ProtectedRoutesRespo=()=>{
        const isAuth=useAuthRespo();
        return isAuth ? <Outlet/> : <Login/>
      }
      const useAuthControl=()=>{
        return user && (user.role==='controleur' || user.auth_id==37)
      }
      const ProtectedRoutesControl=()=>{
        const isAuth=useAuthControl();
        return isAuth ? <Outlet/> : <Login/>
      }
     
    return(
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/signin" Component={Login} />
                    <Route path="/signout" Component={LogoutButton} />
                    <Route path="/forgot_password" Component={ForgotPassword} />
                    <Route path="/reset_password/:token" Component={ResetPassword} />
                    <Route path="/change_password/:id" Component={ChangePassword} />
                    <Route path="/welcome" Component={Welcome} />
                    <Route path="/historiques" Component={Historiques} />
                    <Route path="/historiques/:type" Component={TableGridHistorique} />
                    <Route path="/historiques/:type/:id" Component={HistoriquesDetails} />
                    {/* routes du menu */}
                    <Route element={<ProtectedRoutesControl/>}>
                    <Route path="/upload" element={<Upload/>} />
                    <Route path="/controles" element={<Controles/>} />
                    <Route path="/controles/creation" element={<Creation/>} />
                    <Route path="/controles/modification" element={<Modification/>} />
                    <Route path="/controles/departs" element={<Departs/>} />
                    <Route path="/controles/mdp" element={<MDP/>} />
                    <Route path="/controles/dupliques" element={<Dupliques/>} />
                    <Route path="/controles/dormants" element={<Dormants/>} />
                    <Route path="/controles/cree_desac" element={<CreeDesac/>} />
                    <Route path="/controles/nomenclatures" element={<Nomenclatures/>} />
                    <Route path="/controles/orphelins" element={<Orphelins/>} />
                    <Route path="/controles/inactifs" element={<Inactifs/>} />
                    <Route path="/controles/desac_reac" element={<DesacReac/>} />
                    </Route>
                    
                    
                    <Route element={<ProtectedRoutesRespo/>}>
                        <Route path="/validation" element=<Validation/>/>
                        <Route path="/validation/:id" element=<ValidationDetails/> />
                    </Route>
                    
                    
                    <Route element={<ProtectedRoutesAdmin/>}>
                        <Route path="/configuration" element=<Configuration/> />
                        <Route path="/configuration/users" element=<GestionUsers/>/> 
                        <Route path="/configuration/echantillonnage" element=<GestionEchan/> />
                        <Route path="/configuration/mdp" element=<GestionMdp/> />
                    </Route>
                    <Route element={<ProtectedRoutesAdminR/>}>
                      <Route path="/configuration/admins" element=<GestionAdmins/>/>
                    </Route>
                    
                   
                </Routes>
            </div>
  </Router>
    )
}
const mapStateToProps = (state) => ({
    user: state.userState.user,
  });
  
  const mapDispatchToProps = (dispatch) => ({
    loginUser: (userData) => dispatch(loginSuccess(userData)),
    logoutUser: () => dispatch(logout()),
  });
  
 
  export default connect(mapStateToProps, mapDispatchToProps)(Routier);