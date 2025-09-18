import styled from 'styled-components'

export const MainContainer = styled.div`
height:100vh;
width:100vw;
background-color:#24263c;
font-family:Roboto;
display:flex;
align-items:center;
justify-content:center;`

export const CardContainer = styled.div`
padding:50px; 
background-color:#383a4e;
display:flex;
flex-direction:column;
align-items:center;
justify-content:center;
border-radius:05px;`

export const Heading = styled.h1`
font-size:30px;color:#f8fafc;
font-family:Roboto;`
export const About = styled.p`font-size:15px;color:#edeeff;`
export const PasswordInput = styled.input`
height:40px;
width:100%;
border:0;
outline:none;
background-color:white;
border-radius:03px;
margin-top:20px;
padding:10px;`
export const WarningMsg = styled.p`font-size:15px;color:#ef4444;`
