import { Helmet } from "react-helmet"
import { TestDiv } from "./styled"

const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Main - MW Market</title>
      </Helmet> 
      <h1>HOME</h1>
    </>
  )
}

export default HomePage 