import { gql } from "apollo-server";

const typeDefs = gql`
type User{
  id:ID!
  name: String!
  username:String!
  age:Int!
  nationality: Nationality!
  friends:[User]
  fovoriteMovies:[Movie]
}

type Movie{
  id:ID!
  name:String!
  yearOfPublication:Int!
  isInTheaters:Boolean!
}
type Query {
  users: [User!]!
  user(id:ID!):User
  movies:[Movie!]!
  movie(name:String!):Movie
}

input createUserInput{
  name: String!
  username:String!
  age:Int!
  nationality: Nationality = KENYA
}

input UpdateUserInput {
  id:ID!
  newUsername:String!
}

type Mutation{
  createUser(input:createUserInput!): User
  updateUserName(input:UpdateUserInput)
}
enum Nationality {
  CANADA
  BRAZIL
  UNITED_STATES
  KENYA
  UNITED_KINGDOM
  EGYPT
  JAPAN
  FRANCE
  GERMANY
  INDIA
  ITALY
  SPAIN
}
`
export { typeDefs };
