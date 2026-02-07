import {} from '@chakra-ui/icons';
import { Container, Heading, SimpleGrid } from '@chakra-ui/react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import Column from './components/Column';
import DarkModeIconButton from './components/DarkModeIconButton';
import { ColumnType } from './utils/enums';
import axios from 'axios'
import './cardP.css'
import { Link } from "react-router-dom";
import React, { useEffect, useState } from 'react'

function App2() {
  return (
    <main>
      <Heading
        fontSize={{ base: '4xl', sm: '5xl', md: '6xl' }}
        fontWeight="bold"
        textAlign="center"
        bgGradient="linear(to-l, #7928CA, #FF0080)"
        bgClip="text"
        mt={5}
      >

    
      
      </Heading>
      <div style={{marginTop:'1%',paddingTop:'1%',width:'91%', marginLeft:'50px',boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)'}}>
  <Link style={{margin:'2%', fontWeight:"bold" ,color:'blue', bgGradient:"linear(to-l, #7928CA, #FF0080)"}} to="/ProjectCard">la listes des projets</Link>
  <Link style={{margin:'2%', fontWeight:"bold" ,color:'blue', bgGradient:"linear(to-l, #7928CA, #FF0080)"}} to="/App2">progression des projets</Link>
  <i style={{marginLeft:'55%', fontWeight:"bold" ,color:'blue', bgGradient:"linear(to-l, #7928CA, #FF0080)"}} className="fs-4 bi-folder2"></i>
  <hr style={{width:'85%' }}/>
</div>
     
      <DndProvider backend={HTML5Backend} >
        <Container maxWidth="container.lg" px={4} py={10} style={{boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)'}}>
          <SimpleGrid
            columns={{ base: 1, md: 4 }}
            spacing={{ base: 16, md: 4 }}
            style={{marginLeft:'5%' , width:'1200px'}}
          >
            <Column column={ColumnType.TO_DO} />
            <Column column={ColumnType.IN_PROGRESS} />
            <Column column={ColumnType.COMPLETED} />
          </SimpleGrid>
        </Container>
      </DndProvider>
    </main>
  );
}

export default App2;