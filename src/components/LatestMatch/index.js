import './index.css'

const LatestMatch = props => {
  const {eachLatest} = props
  const {umpires, result, manOfTheMatch, venue, competingTeam} = eachLatest
  const {competingTeamLogo, firstInnings, secondInnings, date} = eachLatest

  return (
    <div className="latest-container">
      <div className="heading-container">
        <div className="card-container">
          <p className="heading">{competingTeam}</p>
          <p className="date">{date}</p>
          <p className="venue">{venue}</p>
          <p className="result">{result}</p>
        </div>
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="team-logo"
        />
      </div>
      <hr className="hr-line" />
      <div className="innings-container">
        <h1 className="innings-heading">First Innings</h1>
        <p className="innings-description">{firstInnings}</p>
        <h1 className="innings-heading">Second Innings</h1>
        <p className="innings-description">{secondInnings}</p>
        <h1 className="innings-heading">Man Of The Match</h1>
        <p className="innings-description">{manOfTheMatch}</p>
        <h1 className="innings-heading">Umpires</h1>
        <p className="innings-description">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
