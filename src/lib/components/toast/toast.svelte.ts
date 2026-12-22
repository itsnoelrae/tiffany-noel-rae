export enum ToastVariant {
	Info = 'info',
	Success = 'success',
	Error = 'error'
}

interface Toast {
	id: number;
	message: string;
	variant: ToastVariant;
}

let nextID = 0;
let toasts = $state<Toast[]>([]);

export const getToasts = () => toasts;

export const dismiss = (id: number) => {
	const index = toasts.findIndex((toast) => toast.id === id);
	if (index !== -1) toasts.splice(index, 1);
};

export const toast = (message: string, variant: ToastVariant = ToastVariant.Info) => {
	const id = nextID++;
	toasts.push({ id, message, variant });
	setTimeout(() => {
		dismiss(id);
	}, 2000);
};
