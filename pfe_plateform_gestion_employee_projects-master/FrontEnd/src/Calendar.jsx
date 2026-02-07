import React from 'react'
import { formatDate } from '@fullcalendar/core'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import { INITIAL_EVENTS, createEventId } from './event-utils'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
export default class DemoApp extends React.Component {

  state = {
    weekendsVisible: true,
    currentEvents: []
  }

  render() {
    return (
      <div className='demo-app'>
        {this.renderSidebar()}
        <div className='demo-app-main'>
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            headerToolbar={{
              left: 'prev,next today',
              center: 'title',
              right: 'dayGridMonth,timeGridWeek,timeGridDay'
            }}
            initialView='dayGridMonth'
            editable={true}
            selectable={true}
            selectMirror={true}
            dayMaxEvents={true}
            weekends={this.state.weekendsVisible}
            select={this.handleDateSelect}
            eventContent={renderEventContent} // custom render function
            eventClick={this.handleEventClick}
            eventsSet={this.handleEvents} // called after events are initialized/added/changed/removed
          />
        </div>
      </div>
    )
  }

  renderSidebar() {
    return (
      <div className='demo-app-sidebar' style={{backgroundColor:'',boxShadow: '3px 7px 5px 5px rgba(0.5, 0.25, 0.25, 0.25)',marginBottom:'2%', width:'97%',marginLeft:'20px'}}>
        <div className='demo-app-sidebar-section'>
         
        </div>
        <div className='demo-app-sidebar-section'>
          <div style={{display:'flex',justifyContent:'center' , marginTop:'15px'}}>
          <div style={{width:"250px",border:"2px solid white",height:"70px",justifyContent:"center" ,marginTop:'30px'}}>
      
      <div style={{display: "flex",justifyContent: "space-around",alignItems: "center", paddingTop: "25px"}}>
      <FontAwesomeIcon icon={faCalendarAlt} style={{color:"blue",fontSize:"30px",paddingLeft:"2px"}}/>
        <h5 style={{color:'blue'}}> {this.state.currentEvents.length} Evenements</h5>
      </div>
    </div>
          <div style={{width:'300px' , height:'100px' , overflow:'scroll', margin:'10px'}}>
          <ul style={{color:'purple' }} >
            {this.state.currentEvents.map(renderSidebarEvent)}
          </ul>
          </div>
         
    </div>
          <label style={{color:'purple' ,marginBottom:'1%', marginLeft:'2%'}}>
            <input
              type='checkbox'
              checked={this.state.weekendsVisible}
              onChange={this.handleWeekendsToggle}
            ></input>
            toggle weekends
          </label>
        </div>
      </div>
    )
  }

  handleWeekendsToggle = () => {
    this.setState({
      weekendsVisible: !this.state.weekendsVisible
    })
  }

  handleDateSelect = (selectInfo) => {
    let title = prompt("Entrer un titre d'événement")
    let calendarApi = selectInfo.view.calendar

    calendarApi.unselect() // clear date selection

    if (title) {
      calendarApi.addEvent({
        id: createEventId(),
        title,
        start: selectInfo.startStr,
        end: selectInfo.endStr,
        allDay: selectInfo.allDay
      })
    }
  }

  handleEventClick = (clickInfo) => {
    if (confirm(`êtes vous sûre vous voulez supprimer '${clickInfo.event.title}'`)) {
      clickInfo.event.remove()
    }
  }

  handleEvents = (events) => {
    this.setState({
      currentEvents: events
    })
  }

}

function renderEventContent(eventInfo) {
  return (
    <>
      <b>{eventInfo.timeText}</b>
      <i>{eventInfo.event.title}</i>
    </>
  )
}

function renderSidebarEvent(event) {
  return (

    <li key={event.id}>
      <b>{formatDate(event.start, {year: 'numeric', month: 'short', day: 'numeric'})}</b> 
      <i style={{margin:'10px'}}>{event.title}</i>
    </li>

    
  )
}
