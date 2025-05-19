import {
  FETCH_USERS,
  FETCH_USERS_SUCCESS,
  FETCH_USERS_ERROR,
  FETCH_PROJECTS,
  FETCH_PROJECTS_SUCCESS,
  FETCH_PROJECTS_ERROR,
  UPDATE_USER,
  UPDATE_PROJECT,
  DELETE_PROJECT
} from './action';

export const initialState = {
  users: [],
  projects: [],
  loading: false,
  error: null
};

export const reducer = (state, action) => {
  switch (action.type) {
    case FETCH_USERS:
    case FETCH_PROJECTS:
      return { ...state, loading: true, error: null };

    case FETCH_USERS_SUCCESS:
      return { ...state, users: action.payload, loading: false };
    case FETCH_PROJECTS_SUCCESS:
      return { ...state, projects: action.payload, loading: false };

    case FETCH_USERS_ERROR:
    case FETCH_PROJECTS_ERROR:
      return { ...state, loading: false, error: action.payload };

    case UPDATE_USER:
      return {
        ...state,
        users: state.users.map((u) => (u.id === action.payload.id ? action.payload : u))
      };

    case UPDATE_PROJECT:
      return {
        ...state,
        projects: state.projects.map((p) => (p.id === action.payload.id ? action.payload : p))
      };

    case DELETE_PROJECT:
      return {
        ...state,
        projects: state.projects.filter((p) => p.id !== action.payload.id)
      };

    default:
      return state;
  }
};
