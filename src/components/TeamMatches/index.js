import {Component} from 'react'
import './index.css'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

const apiUrl = 'https://apis.ccbp.in/ipl'
class TeamMatches extends Component {
  state = {
    isLoading: true,
    teamBanner: '',
    latestMatchesList: [],
    recentMatchesList: [],
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {id} = match.params
    const response = await fetch(`${apiUrl}/${id}`)
    const data = await response.json()
    const formattedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: data.latest_match_details,
      recentMatches: data.recent_matches,
    }
    const {teamBannerUrl, latestMatchDetails, recentMatches} = formattedData

    const formattedLatestMatches = {
      umpires: latestMatchDetails.umpires,
      result: latestMatchDetails.result,
      manOfTheMatch: latestMatchDetails.man_of_the_match,
      id: latestMatchDetails.id,
      date: latestMatchDetails.date,
      venue: latestMatchDetails.venue,
      competingTeam: latestMatchDetails.competing_team,
      competingTeamLogo: latestMatchDetails.competing_team_logo,
      firstInnings: latestMatchDetails.first_innings,
      secondInnings: latestMatchDetails.second_innings,
      matchStatus: latestMatchDetails.match_status,
    }
    const formattedRecentMatches = recentMatches.map(each => ({
      umpires: each.umpires,
      result: each.result,
      manOfTheMatch: each.man_of_the_match,
      id: each.id,
      date: each.date,
      venue: each.venue,
      competingTeam: each.competing_team,
      competingTeamLogo: each.competing_team_logo,
      firstInnings: each.first_innings,
      secondInnings: each.second_innings,
      matchStatus: each.match_status,
    }))

    this.setState({
      teamBanner: teamBannerUrl,
      latestMatchesList: formattedLatestMatches,
      recentMatchesList: formattedRecentMatches,
      isLoading: false,
    })
  }

  render() {
    const {teamBanner, latestMatchesList} = this.state
    const {recentMatchesList, isLoading} = this.state
    return (
      <div className="bg-container">
        {isLoading ? (
          <div testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <div className="card-container">
            <img
              src={teamBanner}
              alt="team banner"
              className="team-banner-img"
            />
            <p className="heading">Latest Matches</p>
            <div className="competing-container">
              <LatestMatch
                key={latestMatchesList.id}
                eachLatest={latestMatchesList}
              />
            </div>
            <ul className="match-card-container">
              {recentMatchesList.map(each => (
                <MatchCard key={each.id} eachMatchCard={each} />
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}

export default TeamMatches
