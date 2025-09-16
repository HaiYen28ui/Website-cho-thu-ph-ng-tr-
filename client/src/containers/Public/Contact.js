import React, { useState } from 'react'
import { InputForm, Button } from '../../components'
import Swal from 'sweetalert2'

const Contact = () => {
    const [payload, setPayload] = useState({
        name: '',
        phone: '',
        content: ''
    })
    const [errors, setErrors] = useState({})

    const validate = () => {
        let tempErrors = {}

        if (!payload.name.trim()) {
            tempErrors.name = 'Họ và tên không được để trống.'
        }
        if (!payload.phone.trim()) {
            tempErrors.phone = 'Số điện thoại không được để trống.'
        } else if (!/^0\d{9}$/.test(payload.phone)) {
            tempErrors.phone = 'Số điện thoại không hợp lệ! (Phải có 10 số và bắt đầu bằng 0)'
        }
        if (!payload.content.trim()) {
            tempErrors.content = 'Nội dung mô tả không được để trống.'
        }

        setErrors(tempErrors)
        return Object.keys(tempErrors).length === 0
    }

    const handleSubmit = () => {
        if (validate()) {
            Swal.fire(`Cảm ơn ${payload.name ? payload.name : ''}`, 'Phản hồi của bạn đã được chúng tôi ghi nhận', 'success').then(() => {
                setPayload({
                    name: '',
                    phone: '',
                    content: ''
                })
                setErrors({})
            })
        }
    }

    return (
        <div className='w-full'>
            <h1 className='text-2xl font-semibold mb-6'>Liên hệ với chúng tôi</h1>
            <div className='flex gap-4'>
                <div className='flex-1 flex flex-col gap-4 h-fit bg-red-400 rounded-3xl p-4 text-white bg-gradient-to-br from-blue-700 to-cyan-400'>
                    <h4>Thông tin liên hệ</h4>
                    <span>Chúng tôi biết bạn có rất nhiều sự lựa chọn. Nhưng cảm ơn vì đã lựa chọn PhongTro123 </span>
                    <span>Điện thoại: 0917 686 101</span>
                    <span>Email: cskh.phongtro123@gmail.com</span>
                    <span>Zalo: 0917 686 101</span>
                    <span>Viber: 0917 686 101</span>
                    <span>Địa chỉ: LE-4.07, Tòa nhà Residen, Phường An phú, Quận 2, TP HCM</span>
                </div>
                <div className='flex-1 bg-white shadow-md rounded-md p-4 mb-6 '>
                    <h4 className='font-medium text-lg'>Liên hệ trực tuyến</h4>
                    <div className='flex flex-col gap-4'>
                        <div>
                            <InputForm
                                label='HỌ VÀ TÊN CỦA BẠN'
                                value={payload.name}
                                setValue={setPayload}
                                keyPayload='name'
                            />
                            {errors.name && <span className='text-red-500 text-sm'>{errors.name}</span>}
                        </div>

                        <div>
                            <InputForm
                                label='SỐ ĐIỆN THOẠI'
                                value={payload.phone}
                                setValue={setPayload}
                                keyPayload='phone'
                            />
                            {errors.phone && <span className='text-red-500 text-sm'>{errors.phone}</span>}
                        </div>

                        <div>
                            <label>NỘI DUNG MÔ TẢ</label>
                            <textarea
                                className='outline-none bg-[#e8f0fe] p-2 rounded-md w-full'
                                value={payload.content}
                                id='desc'
                                cols='30'
                                onChange={e => setPayload(prev => ({ ...prev, content: e.target.value }))}
                                name='content'
                                rows='3'
                            ></textarea>
                            {errors.content && <span className='text-red-500 text-sm'>{errors.content}</span>}
                        </div>

                        <Button
                            text='Gửi liên hệ'
                            bgColor='bg-blue-500'
                            textColor='text-white'
                            fullWidth
                            onClick={handleSubmit}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact
