export default function Joke(props)
 {
  return (
    <>
      <p>Id: {props.id}</p>
      <p>Setup: {props.setup}</p>
      <p>Punchline: {props.punchline}</p>
      <hr />
    </>
  )
}