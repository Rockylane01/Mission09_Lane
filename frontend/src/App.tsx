import "./App.css";

// load team data from the JSON file and normalize to the shape our UI expects
import teamsData from "./CollegeBasketballTeams.json";

const teamList = teamsData.teams.map((t: any) => ({
  name: t.school,
  mascot: t.name,
  location: `${t.city}, ${t.state}`,
}));

function Heading() {
  return (
    <>
      <h1>Welcome to the March Madness Colleges</h1>
    </>
  )
}

function Description() {
  return (
    <>
      <p>Here you can find information about the colleges participating in the March Madness tournament.
        Further information about each team will be available later as development continues. :)</p>
    </>
  )
}

function Team({name, mascot, location}: {name: string, mascot: string, location: string}) {
  return (
    <>
      <h2>{name}</h2>
      <p>Mascot: {mascot}</p>
      <p>Location: {location}</p>
      <br />
      <hr />
      <br />
    </>
  )
}

function TeamList() {
  return (
    <>
      {teamList.map((team) => (<Team {...team} />))}
    </>
  )
}

function App() {
  return (
    <>
      <Heading />
      <Description />
      <TeamList />
    </>
  );
}

export default App;
