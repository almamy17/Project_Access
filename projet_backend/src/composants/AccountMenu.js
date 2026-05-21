import * as React from 'react';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Logout from '@mui/icons-material/Logout';
import { Key } from '@mui/icons-material';
import { Chip } from '@mui/material';
import { stringAvatar } from './PhotoProfil';
import { useNavigate } from 'react-router-dom';
import { logout } from '../redux/actions/user.action';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { useEffect } from 'react';

export default function AccountMenu(props) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const navigate=useNavigate()
  const open = Boolean(anchorEl);
  const dispatch=useDispatch()
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const deconnexion=async()=>{
    // const response = await fetch('/logout', {
    //     method: 'GET',
    //     headers: { 'Content-Type': 'application/json' },
    //   });
    const access_token = localStorage.getItem('access_token');
    const response = await axios.post('/logout', {}, {
      headers: { 'Authorization': `Bearer ${access_token}` }
    });
    try{
        // const data = await response.json();
        if(response.data.message==="succes") {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          dispatch(logout());
          navigate(response.data.next_step);  
        }     
      } catch (error) {
        if (error.response) {
          console.log(error.response)
          console.log(error.response.status)
          console.log(error.response.headers)
      }
      }
  }
  const changeMdp=()=>{
    navigate(`/change_password/${parseInt(props.id)}`)
  }
  

  return (
    <React.Fragment>
      <Box sx={{ display: 'flex', alignItems: 'center', textAlign: 'center' }}>
        <Tooltip title="Mon compte">
          <IconButton
            onClick={handleClick}
            size="small"
            sx={{ ml: 2 }}
            aria-controls={open ? 'account-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
          >
            <Chip avatar={<Avatar {...stringAvatar(props.username)} />} label={props.username} variant="outlined" clickable />
          </IconButton>
        </Tooltip>
      </Box>
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        PaperProps={{
          elevation: 0,
          sx: {
            overflow: 'visible',
            filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
            mt: 1.5,
            '& .MuiAvatar-root': {
              width: 32,
              height: 32,
              ml: -0.5,
              mr: 1,
            },
            '&:before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {/* <MenuItem onClick={handleClose}>
          <Avatar /> Profile
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <Avatar /> My account
        </MenuItem>
        <Divider /> */}
        <MenuItem onClick={changeMdp}>
          <ListItemIcon>
            <Key fontSize="small"/>
          </ListItemIcon>
          Modifier password
        </MenuItem>
        <MenuItem onClick={deconnexion}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Deconnecter
        </MenuItem>
      </Menu>
    </React.Fragment>
  );
}