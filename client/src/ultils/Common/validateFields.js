const validate = (payload, setInvalidFields) => {
    let invalids = 0;
    let fields = Object.entries(payload);
    setInvalidFields([]); 

    fields.forEach(([key, value]) => {
        if (typeof value === 'string' && value.trim() === '') {
            setInvalidFields(prev => [...prev, {
                name: key,
                message: 'Bạn không được bỏ trống trường này.'
            }]);
            invalids++;
        }
    });

    fields.forEach(([key, value]) => {
        switch (key) {
            case 'password':
                if (value.length < 8 || !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
                    setInvalidFields(prev => [...prev, {
                        name: key,
                        message: 'Mật khẩu phải có ít nhất 8 ký tự, chứa chữ hoa, chữ thường và số.'
                    }]);
                    invalids++;
                }
                break;
            case 'phone':
                if (!/^0\d{9}$/.test(value)) {
                    setInvalidFields(prev => [...prev, {
                        name: key,
                        message: 'Số điện thoại không hợp lệ! (Phải có 10 số, bắt đầu bằng 0)'
                    }]);
                    invalids++;
                }
                break;
            case 'priceNumber':
            case 'areaNumber':
                if (+value === 0) {
                    setInvalidFields(prev => [...prev, {
                        name: key,
                        message: 'Chưa đặt giá trị cho trường này.'
                    }]);
                    invalids++;
                }
                if (isNaN(value) || +value < 0) {
                    setInvalidFields(prev => [...prev, {
                        name: key,
                        message: 'Trường này phải là số dương.'
                    }]);
                    invalids++;
                }
                break;
            default:
                break;
        }
    });

    return invalids;
};

export default validate;
