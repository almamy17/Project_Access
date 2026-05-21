import React, { useState } from "react";

import { NavSidebar } from "./NavSidebar";
import BodyWrapper from "./BodyWrapper";
import Header from "./Header";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import axios from "axios";



export const DashboardLayout = ({ children }) => {
  const location=useLocation()
  const title=location.state?.title
  const iconname=location.state?.iconname
  // const [data,setData]=useState(null)
  const userInfo=useSelector((state)=>state.userState.user);
  useEffect(() => {
    const refreshAccessToken = async () => {
      const refresh_token = localStorage.getItem('refresh_token');
      if (refresh_token) {
        try {
          const response = await axios.post('/refresh', {}, {
            headers: { 'Authorization': `Bearer ${refresh_token}` }
          });
          if (response.data.access_token) {
            localStorage.setItem('access_token', response.data.access_token);
            console.log( localStorage.getItem('access_token'))
          }
        } catch (error) {
          console.error('Error refreshing access token:', error);
        }
      }
    };

    refreshAccessToken();
  }, []);
  // const pickUser = async (e) => {
  //   e.preventDefault();    
  //   const response = await fetch('/info_user');
    
  //   if (response.ok) {
  //       const data=await response.json();
  //       setData(data)
  //       console.log(data)                    
  //   }else{
  //       console.log('Failed.....')
  //   } 
  // };
  // pickUser();

  return (
    <BodyWrapper>
      <div className="flex h-screen bg-white">
        <NavSidebar userInfo={userInfo} />

        <div className="flex flex-col flex-1 overflow-auto">
          <main className="content">
            <section className="sm:flex-row flex flex-col flex-1">
              <div
                className="flex flex-col flex-1 content-box"
                style={{ flexGrow: 2, flexBasis: "0%" }}
              >
               { userInfo && <Header iconname={iconname}  title={title} username={userInfo.username} id={userInfo.auth_id} />}
                {children}
              </div>
            </section>
          </main>
        </div>
      </div>
    </BodyWrapper>
  );
};
