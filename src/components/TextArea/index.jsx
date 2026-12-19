import style from './textarea.module.css'
export const TextArea = ({ children, ...rest }) => (
    <textarea className={style.textarea} {...rest}>{children}</textarea>
)