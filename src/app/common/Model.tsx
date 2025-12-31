"use client";
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ModelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit?: () => void;
  showConfirm?: boolean;
  showCancel?: boolean;
  title?: string;
  children: React.ReactNode;
  description?: string;
}

export default function Model({
  open,
  onOpenChange,
  onSubmit,
  showConfirm = false,
  showCancel = false,
  title,
  description,
  children,
}: ModelProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && (<p className="text-sm text-muted-foreground">{description}</p>)}

        </DialogHeader>

        <div className="py-2">{children}</div>

        {(showConfirm || showCancel) && (
          <DialogFooter className="flex gap-2">
            {showCancel && (
              <Button variant="secondary" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
            )}
            {showConfirm && (
              <Button variant="destructive" onClick={onSubmit}>
                Confirm
              </Button>
            )}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
