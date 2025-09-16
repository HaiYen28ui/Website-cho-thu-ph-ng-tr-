import React, { useState, useEffect } from 'react';
import { InputForm, Button } from '../../components';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import * as actions from '../../store/actions';
import validate from '../../ultils/Common/validateFields';
import { path } from '../../ultils/constant'

const Login = () => {
    const location = useLocation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isLoggedIn, msg, update } = useSelector(state => state.auth);
    const [isRegister, setIsRegister] = useState(location.state?.flag);
    const [invalidFields, setInvalidFields] = useState([]);
    const [payload, setPayload] = useState({ phone: '', password: '', name: '' });

    useEffect(() => {
        setIsRegister(location.state?.flag);
    }, [location.state?.flag]);

    useEffect(() => {
        if (isLoggedIn) navigate('/');
    }, [isLoggedIn]);

    useEffect(() => {
        if (msg) Swal.fire('Thông báo', msg, 'error');
    }, [msg, update]);

   
    const handleSubmit = async () => {
        let finalPayload = isRegister ? payload : { phone: payload.phone, password: payload.password };
        let invalids = validate(finalPayload, setInvalidFields);
        if (invalids === 0) {
            isRegister ? handleRegister() : dispatch(actions.login(payload));
        }
    };

    const handleRegister = async () => {
        try {
            const response = await dispatch(actions.register(payload)); 
            if (response?.data?.err === 0) {
                Swal.fire('Thành công', 'Đăng ký thành công, vui lòng đăng nhập!', 'success');
                setIsRegister(false); 
                setPayload({ phone: '', password: '', name: '' }); 
            } else {
                Swal.fire('Lỗi', response?.data?.msg || 'Đăng ký thất bại!', 'error');
            }
        } catch (error) {
            console.error('Lỗi đăng ký:', error);
            Swal.fire('Lỗi', 'Có lỗi xảy ra khi đăng ký', 'error');
        }
    };

    return (
        <div className='flex items-center justify-center min-h-screen bg-gray-100'>
            <div className='bg-white p-8 rounded-lg shadow-md w-full max-w-md'>
                <h3 className='text-2xl font-semibold text-center mb-6'>{isRegister ? 'Đăng ký tài khoản' : 'Đăng nhập'}</h3>
                <div className='space-y-4'>
                    {isRegister && <InputForm label='Họ Tên' value={payload.name} setValue={setPayload} keyPayload='name' invalidFields={invalidFields} setInvalidFields={setInvalidFields} />}
                    <InputForm label='Số điện thoại' value={payload.phone} setValue={setPayload} keyPayload='phone' invalidFields={invalidFields} setInvalidFields={setInvalidFields} />
                    <InputForm label='Mật khẩu' value={payload.password} setValue={setPayload} keyPayload='password' type='password' invalidFields={invalidFields} setInvalidFields={setInvalidFields} />
                    <Button text={isRegister ? 'Đăng ký' : 'Đăng nhập'} onClick={handleSubmit} bgColor='bg-blue-500' textColor='text-white' fullWidth />
                </div>
                <div className='flex justify-between mt-4 text-sm'>
                    {isRegister ? (
                        <p>Bạn đã có tài khoản? <span className='text-blue-500 cursor-pointer hover:underline' onClick={() => setIsRegister(false)}>Đăng nhập ngay</span></p>
                    ) : (
                        <>
                            <p className='text-blue-500 cursor-pointer hover:underline'>Bạn quên mật khẩu?</p>
                            <p className='text-blue-500 cursor-pointer hover:underline' onClick={() => setIsRegister(true)}>Tạo tài khoản mới</p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Login;
