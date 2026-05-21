import React from 'react';
import { FaCogs, FaSlidersH } from 'react-icons/fa';
import './Sidebar.css'

const Sidebar1 = () => {
  return (
    <div className="sidebar">
      <ul>
        <li>
          <a href="#">
            <FaSlidersH /> Contrôle
          </a>
        </li>
        <li>
          <a href="#">
            <FaCogs /> Configuration
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar1;
