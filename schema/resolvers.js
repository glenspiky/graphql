import { UserList,MovieList } from "../fakeData.js";
import _ from "lodash"
const resolvers = {
  Query:{
    //User resolvers
    users() {
      return UserList
    },
    user:(parent, args) => {
      const id = args.id
      const user = _.find(UserList,{id:Number(id)})
      return user
    },
    //movie resolvers
    movies:()=>{
      return MovieList
    },
    movie:(parent,args)=>{
      const name = args.name
      const movie = _.find(MovieList,{name})
      return movie

    }
  },
  User:{
    fovoriteMovies:()=>{
      return _.filter(MovieList,(movie)=> movie.yearOfPublication >= 2000 && movie.yearOfPublication <= 2010)
    }
  }
}

export { resolvers };  
