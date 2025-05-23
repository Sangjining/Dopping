import {
  fetchAllProjects,
  approveProject,
  rejectProject,
  ProjectVisibility,
  deleteProjectByAdmin,
  fetchAllUsers,
  deactivateUser
} from '../../service/apiService';

export const FETCH_USERS = 'FETCH_USERS';
export const FETCH_USERS_SUCCESS = 'FETCH_USERS_SUCCESS';
export const FETCH_USERS_ERROR = 'FETCH_USERS_ERROR';

export const FETCH_PROJECTS = 'FETCH_PROJECTS';
export const FETCH_PROJECTS_SUCCESS = 'FETCH_PROJECTS_SUCCESS';
export const FETCH_PROJECTS_ERROR = 'FETCH_PROJECTS_ERROR';

export const UPDATE_USER = 'UPDATE_USER';
export const UPDATE_PROJECT = 'UPDATE_PROJECT';
export const DELETE_PROJECT = 'DELETE_PROJECT';

// 유저 전체 조회
export const fetchUsers = () => async (dispatch) => {
  dispatch({ type: FETCH_USERS });
  try {
    const res = await fetchAllUsers();
    dispatch({ type: FETCH_USERS_SUCCESS, payload: res.data });
  } catch (error) {
    dispatch({ type: FETCH_USERS_ERROR, payload: error.message });
  }
};

// 프로젝트 전체 조회
export const fetchProjects = () => async (dispatch) => {
  dispatch({ type: FETCH_PROJECTS });
  try {
    const res = await fetchAllProjects();
    dispatch({ type: FETCH_PROJECTS_SUCCESS, payload: res.data });
  } catch (error) {
    dispatch({ type: FETCH_PROJECTS_ERROR, payload: error.message });
  }
};

// 프로젝트 승인
export const approve = (projectId) => async (dispatch) => {
  try {
    const res = await approveProject(projectId);
    dispatch({ type: UPDATE_PROJECT, payload: res.data });
  } catch (error) {
    console.error('승인 실패:', error);
  }
};

// 프로젝트 거절
export const reject = (projectId) => async (dispatch) => {
  try {
    const res = await rejectProject(projectId);
    dispatch({ type: UPDATE_PROJECT, payload: res.data });
  } catch (error) {
    console.error('거절 실패:', error);
  }
};

// 프로젝트 숨김/공개
export const toggleVisibility = (projectId) => async (dispatch) => {
  try {
    const res = await ProjectVisibility(projectId);
    dispatch({ type: UPDATE_PROJECT, payload: res.data });
  } catch (error) {
    console.error('공개 여부 변경 실패:', error);
  }
};

// 프로젝트 삭제
export const deleteProject = (projectId) => async (dispatch) => {
  try {
    const res = await deleteProjectByAdmin(projectId);
    dispatch({ type: DELETE_PROJECT, payload: res.data });
  } catch (error) {
    console.error('삭제 실패:', error);
  }
};

// 유저 제재
export const deactivate = (userId, status) => async (dispatch) => {
  try {
    const res = await deactivateUser(userId, status);
    dispatch({ type: UPDATE_USER, payload: res.data });
  } catch (error) {
    console.error('유저 제재 실패:', error);
  }
};