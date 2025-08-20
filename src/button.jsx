export function ButtonBuilder(props) {
  return (
    <button
      onClick={() => props.func(props.text)}
      style={{
        width: props.w,
        height: props.h,
        backgroundColor: props.bg,
        borderRadius: props.r,
        color: props.c,
        marginLeft: props.lt,
        marginRight: props.rt,
        marginTop: props.tp,
        position: props.pos,
        right: props.right,
      }}
    >
      {props.text}
    </button>
  );
}
