
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
        likes: 0,
        dislikes:0,
        handleLike:() =>{
          this.setState((prevState) => ({
            likes: prevState.likes + 1
          }));
        },
        handleDislike:() =>{
          this.setState((prevState) => ({
            dislikes: prevState.dislikes + 1
          }))
        }
      }
  }
  render() {
    return (
     <div  className='content-rating'>
      <h1>Computer Communication Development Institute</h1>
        <p>
    <i className="text-sky-700 font-semibold">Computer Communication Development Institute</i> (CCDI) is a vibrant hub
    for students passionate about <strong>programming</strong>, <strong>networking</strong>, and cutting-edge
    <strong> technology</strong>. Our programs combine solid theoretical foundations with intensive hands-on training,
    giving learners the skills to code robust applications, design secure networks, and innovate in fields like AI,
    cloud computing, and cybersecurity.
  </p>

  <p>
    At CCDI, education goes beyond the computer lab. We foster a balanced student life where
    <strong> sports and wellness</strong> play a key role alongside academic growth. Through campus tournaments,
    fitness activities, and team events, students build leadership, collaboration, and problem-solving abilities that
    complement their technical expertise.
  </p>

  <p>
    By blending <strong>technology-driven learning</strong>, dynamic extracurriculars, and a supportive community,
    CCDI prepares graduates to excel in the fast-moving digital world. Whether your goal is to become a professional
    programmer, a skilled network engineer, or a well-rounded tech innovator, CCDI provides the tools, mentorship,
    and real-world experiences to help you thrive.
  </p>
        <div className='rating-buttons'>
          <button className='like-button' onClick={this.state.handleLike}>
            Like ({this.state.likes})
          </button>
          <button className='dislike-button' onClick={this.state.handleDislike}>
            Dislike ({this.state.dislikes})
          </button>
        </div>
     </div>
    );
  }
}

export default ContentRating;
