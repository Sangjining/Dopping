import { useReducer } from 'react';
import { reducer, initialState } from './reducer';
import {
  fetchUsers,
  fetchProjects,
  approve,
  reject,
  toggleVisibility,
  deleteProject,
  deactivate
} from './action';

export const useAdminStore = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const bind = (fn) => (...args) => fn(...args)(dispatch);

  const actions = {
    fetchUsers: bind(fetchUsers),
    fetchProjects: bind(fetchProjects),
    approve: bind(approve),
    reject: bind(reject),
    toggleVisibility: bind(toggleVisibility),
    deleteProject: bind(deleteProject),
    deactivate: bind(deactivate)
  };

  return { state, actions };
};
