import { commonApi } from "./commonApi"
import { serverURL } from "./severURL"


// addtodo
export const addTodoApi = async (reqBody) => {
    return await commonApi("POST", `${serverURL}/todo`, reqBody)
}
// delete
export const deleteApi = async (id) => {
    return await commonApi("DELETE", `${serverURL}/todo/${id}`, "")
}
// gettodo
export const getTodoApi = async () => {
    return await commonApi("GET", `${serverURL}/todo`, "")
}
// edit
export const editTodoApi = async (id,reqBody) => {
    return await commonApi("PUT", `${serverURL}/todo/${id}`, reqBody)
}
