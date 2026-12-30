import { useEffect, useRef } from 'react'
import { session_api } from '../../../service/auth'
import { useDispatch, useSelector } from 'react-redux'
import { clearUser, setUser } from '../slice/userSlice'

function useUser() {
    const dispatch = useDispatch()
    const requested = useRef(false)
    const user = useSelector((state) => state.user.user)

    useEffect(() => {
        if (requested.current) return
        requested.current = true

        const loadUser = async () => {
            try {
                const res = await session_api()
                if (res?.status && res.user) {
                    dispatch(setUser(res.user))
                } else {
                    dispatch(clearUser())
                }
            } catch (error) {
                dispatch(clearUser())
                console.error('Unable to load session', error)
            }
        }

        loadUser()
    }, [dispatch])

    return user
}

export default useUser
