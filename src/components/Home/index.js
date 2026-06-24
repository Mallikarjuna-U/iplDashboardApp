import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import './index.css'
import TeamCard from '../TeamCard'

const apiUrl = 'https://apis.ccbp.in/ipl'

class Home extends Component {
  state = {homeCardsList: []}

  componentDidMount() {
    this.getHomeCards()
  }

  getHomeCards = async () => {
    const response = await fetch(apiUrl)
    const jsonData = await response.json()
    const formattedData = jsonData.teams.map(each => ({
      name: each.name,
      id: each.id,
      teamImageUrl: each.team_image_url,
    }))
    this.setState({homeCardsList: formattedData})
  }

  render() {
    const {homeCardsList} = this.state
    return (
      <div className="bg-container">
        <div className="heading-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
            alt="ipl logo"
            className="ipl-logo"
          />
          <h1 className="heading">IPL Dashboard</h1>
        </div>
        <ul className="ipl-teams">
          {homeCardsList.length === 0 ? (
            <div testid="loader">
              <Loader type="Oval" color="#ffffff" height={50} width={50} />
            </div>
          ) : (
            homeCardsList.map(each => (
              <TeamCard key={each.id} eachTeam={each} />
            ))
          )}
        </ul>
      </div>
    )
  }
}

export default Home
