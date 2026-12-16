import Chrome from './components/Chrome'
import Opening from './scenes/Opening'
import ActI from './scenes/ActI'
import ActII from './scenes/ActII'
import ActIII from './scenes/ActIII'
import ActIV from './scenes/ActIV'
import ActV from './scenes/ActV'
import ActVI from './scenes/ActVI'
import ActVII from './scenes/ActVII'
import ActVIII from './scenes/ActVIII'
import Finale from './scenes/Finale'
export default function App() {
  return (
    <>
      <Chrome />
      <main>
        <Opening />
        <ActI />
        <ActII />
        <ActIII />
        <ActIV />
        <ActV />
        <ActVI />
        <ActVII />
        <ActVIII />
        <Finale />
      </main>
    </>
  )
}
