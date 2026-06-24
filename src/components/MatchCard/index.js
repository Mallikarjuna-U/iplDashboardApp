import './index.css'

const MatchCard = props => {
  const {eachMatchCard} = props
  const {competingTeam, competingTeamLogo} = eachMatchCard
  const {result, matchStatus} = eachMatchCard

  return (
    <li className="match-item">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="match-logo"
      />
      <p className="match-name">{competingTeam}</p>
      <p className="match-result">{result}</p>
      <p className="match-score">{matchStatus}</p>
    </li>
  )
}

export default MatchCard
