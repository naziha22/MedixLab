export const login = (info) => {
    localStorage.setItem("storeg", info.storage)
    localStorage.setItem("userrole", info.user.role)
    localStorage.setItem("isactivate", info.user.isActivated)
  
}

export const logout = () => {
    localStorage.clear()
    window.location.replace("/");

}
export const utillogout = () => {
    localStorage.clear()
    window.location.replace("/");
}
export const isLogin = () => {
    if (localStorage.getItem("storeg") && localStorage.getItem("userrole"))
        return true
    else
        return false
}

export const GetRole = () => {
    return localStorage.getItem("userrole") 
}
export const isactivate = () => {
    return localStorage.getItem("isactivate") 
}